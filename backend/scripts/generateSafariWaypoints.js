const fs = require('fs');
const path = require('path');
const allDestinations = require('./data/destinationsData.js');
const { PLACEHOLDER_IMAGE } = require('./data/destinationImagesMap.js');

function distKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const circuitSlugs = [
  // 1. Ahmedabad & Gandhinagar Hub
  'historic-city-of-ahmedabad',
  'calico-museum-of-textiles',
  'sardar-patel-national-memorial',
  'dhamma-pitha-vipassana-centre',
  'auto-world-vintage-car-museum',
  'akshardham-gandhinagar',
  'thol-lake-bird-sanctuary',
  
  // 2. North Gujarat & Aravalli Ranges
  'modhera-sun-temple',
  'rani-ki-vav',
  'taranga-hills',
  'ambaji-temple',
  'jessore-sloth-bear-sanctuary',
  'polo-forest',
  'shamlaji-temple',
  
  // 3. Eastern Highlands & Central Corridor
  'ratanmahal-sloth-bear-sanctuary',
  'champaner-pavagadh',
  'tuwa-hot-springs',
  'dakor-ranchhodraiji',
  'baroda-museum-picture-gallery',
  'maharaja-fateh-singh-museum',
  'statue-of-unity',
  'zarwani-waterfalls',
  'shoolpaneshwar-wildlife-sanctuary',
  
  // 4. South Gujarat & Dangs Highlands
  'kabirvad-island-sanctuary',
  'bhagatrav-harappan-outpost',
  'suvali-beach',
  'dumas-beach',
  'dandi-memorial-wellness-retreat',
  'unai-hot-springs',
  'vansda-national-park',
  'tithal-beach',
  'wilson-hills',
  'don-hill-station',
  'gira-waterfalls-waghai',
  'purna-wildlife-sanctuary',
  'saputara-hill-station',
  'saputara-nature-cure-ashram',
  
  // 5. Gulf Coast, Bhal & Saurashtra Gateways
  'nal-sarovar-bird-sanctuary',
  'lothal-harappan-port',
  'rangpur-harappan-site',
  'velavadar-blackbuck-national-park',
  'palitana-temples',
  'rojdi-harappan-settlement',
  'watson-museum-rajkot',
  
  // 6. Southern Saurashtra & Gir Wilderness
  'tulsishyam-hot-springs',
  'gir-national-park',
  'somnath-beach',
  'somnath-temple',
  'chorwad-beach',
  'uparkot-fort',
  
  // 7. Porbandar & Dwarka Holy Coast
  'madhavpur-beach',
  'madhavpur-coastal-wellness-retreat',
  'porbandar-bird-sanctuary',
  'kirti-mandir-porbandar',
  'barda-wildlife-sanctuary',
  'gaga-wildlife-sanctuary',
  'dwarkadhish-temple',
  'shivrajpur-beach',
  'nageshwar-jyotirlinga',
  
  // 8. Gulf of Kutch & Marine Realm
  'marine-national-park-jamnagar',
  'khijadiya-bird-sanctuary',
  'lakhota-palace',
  
  // 9. Kutch Peninsula, Great Rann & Harappan Strongholds
  'wild-ass-sanctuary-little-rann',
  'shikarpur-harappan-workshop',
  'surkotada-harappan-citadel',
  'kutch-desert-wildlife-sanctuary',
  'dholavira-harappan-city',
  'prag-mahal-aina-mahal',
  'kutch-museum-bhuj',
  'desalpar-harappan-settlement',
  'vijay-vilas-palace',
  'mandvi-beach'
];

const destMap = new Map(allDestinations.map(d => [d.slug, d]));
const ordered = circuitSlugs.map(slug => destMap.get(slug));

let cumKm = 0;
const waypoints = ordered.map((d, i) => {
  const prev = i > 0 ? ordered[i - 1] : null;
  const leg = prev ? distKm(prev.location.latitude, prev.location.longitude, d.location.latitude, d.location.longitude) : 0;
  cumKm += leg;

  const svgX = Math.round(70 + ((d.location.longitude - 68.8) / (74.3 - 68.8)) * 860);
  const svgY = Math.round(40 + ((24.6 - d.location.latitude) / 4.3) * 300);

  const hours = i === 0 ? 'Start Hub' : ('+' + Math.round(leg) + ' km • ~' + (leg < 50 ? '45 min' : (Math.round(leg / 50 * 10) / 10) + ' hrs') + ' drive');

  return {
    id: 'wp-' + d.slug,
    name: d.name,
    slug: d.slug,
    category: d.category,
    categorySlug: d.categorySlug,
    district: d.location.district,
    region: d.region,
    distKm: Math.round(cumKm),
    timeHours: hours,
    tagline: d.tagline,
    photoUrl: d.images[0]?.url || PLACEHOLDER_IMAGE,
    link: '/destinations/' + d.slug,
    svgX,
    svgY,
    angle: 0,
    culturalNote: d.shortDescription || d.tagline
  };
});

// Spatial relaxation pass so close destinations in same city do not overlap
for (let iter = 0; iter < 50; iter++) {
  for (let i = 0; i < waypoints.length; i++) {
    for (let j = i + 1; j < waypoints.length; j++) {
      const dx = waypoints[j].svgX - waypoints[i].svgX;
      const dy = waypoints[j].svgY - waypoints[i].svgY;
      const dist = Math.hypot(dx, dy);
      const minDist = 22;
      if (dist < minDist) {
        const overlap = (minDist - (dist || 0.1)) / 2;
        const angle = dist === 0 ? (i * 1.2) : Math.atan2(dy, dx);
        const shiftX = Math.round(Math.cos(angle) * overlap);
        const shiftY = Math.round(Math.sin(angle) * overlap);
        waypoints[i].svgX -= shiftX;
        waypoints[i].svgY -= shiftY;
        waypoints[j].svgX += shiftX;
        waypoints[j].svgY += shiftY;
      }
    }
  }
}

// Keep within SVG viewport bounds [80, 920] x [40, 340]
waypoints.forEach((w, i) => {
  w.svgX = Math.max(80, Math.min(920, w.svgX));
  w.svgY = Math.max(40, Math.min(340, w.svgY));

  const next = i < waypoints.length - 1 ? waypoints[i + 1] : waypoints[0];
  w.angle = Math.round(Math.atan2(next.svgY - w.svgY, next.svgX - w.svgX) * 180 / Math.PI);
});

const tsLines = [
  '// AUTOGENERATED GUJARAT 72 DESTINATIONS ROAD CIRCUIT',
  'export interface SafariWaypoint {',
  '  id: string;',
  '  name: string;',
  '  slug: string;',
  '  category: string;',
  '  categorySlug: string;',
  '  district: string;',
  '  region: string;',
  '  distKm: number;',
  '  timeHours: string;',
  '  tagline: string;',
  '  photoUrl: string;',
  '  link: string;',
  '  svgX: number;',
  '  svgY: number;',
  '  angle: number;',
  '  culturalNote: string;',
  '}',
  '',
  'export interface CircuitCategory {',
  '  name: string;',
  '  slug: string;',
  '  icon: string;',
  '  count: number;',
  '}',
  '',
  'export const CIRCUIT_CATEGORIES: CircuitCategory[] = [',
  "  { name: 'All 72 Circuit Wonders', slug: 'all', icon: '🌟', count: 72 },",
  "  { name: 'Heritage Sites', slug: 'heritage-sites', icon: '🏛️', count: 8 },",
  "  { name: 'Religious Sites', slug: 'religious-sites', icon: '🛕', count: 8 },",
  "  { name: 'Flora & Fauna', slug: 'flora-fauna', icon: '🦁', count: 8 },",
  "  { name: 'Beaches', slug: 'beaches', icon: '🏖️', count: 8 },",
  "  { name: 'Sanctuaries', slug: 'sanctuaries', icon: '🦌', count: 8 },",
  "  { name: 'Weekend Getaways', slug: 'weekend-getaways', icon: '⛰️', count: 8 },",
  "  { name: 'Museums', slug: 'museums', icon: '🏺', count: 8 },",
  "  { name: 'Wellness Tourism', slug: 'wellness-tourism', icon: '🌿', count: 8 },",
  "  { name: 'Indus Valley', slug: 'indus-valley-civilization', icon: '🏺', count: 8 }",
  '];',
  '',
  'export const ALL_SAFARI_WAYPOINTS: SafariWaypoint[] = ' + JSON.stringify(waypoints, null, 2) + ';',
  '',
  'export function buildRouteSvgPath(waypoints: SafariWaypoint[]): string {',
  '  if (!waypoints || waypoints.length === 0) return "";',
  '  if (waypoints.length === 1) return "M " + waypoints[0].svgX + "," + waypoints[0].svgY;',
  '',
  '  const pts = waypoints.map((w, i) => (i === 0 ? "M " : "L ") + w.svgX + "," + w.svgY).join(" ");',
  '  return waypoints.length >= 3 ? pts + " Z" : pts;',
  '}',
  ''
];

const targetPath = path.resolve(__dirname, '..', '..', 'frontend', 'src', 'app', 'features', 'home', 'safari-waypoints.data.ts');
fs.writeFileSync(targetPath, tsLines.join('\n'), 'utf8');
console.log('Successfully written to', targetPath);
