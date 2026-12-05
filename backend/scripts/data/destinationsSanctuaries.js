const { getDbImages } = require('./destinationImagesMap');

module.exports = [
  {
    name: 'Wild Ass Sanctuary, Little Rann of Kutch',
    slug: 'wild-ass-sanctuary-little-rann',
    tagline: 'The Planet\'s Sole Habitat of the Indian Wild Ass (Khur)',
    shortDescription: 'Vast 4,953 sq km salt marsh desert sanctuary preserving the endangered chestnut-colored Indian wild ass (Equus hemionus khur).',
    description: 'The Indian Wild Ass Sanctuary in the Little Rann of Kutch is the last refuge on Earth for the endangered Indian Wild Ass, known locally as the Khur. Spanning nearly 5,000 square kilometers of cracked saline mudflats, scrubland, and elevated vegetated islands called bets, this surreal desert biosphere provides an unforgettable off-road safari experience.',
    detailedDescription: 'Capable of galloping at speeds of up to 50 km/h across the flat salt pans, the Khur thrives in this harsh, arid environment. The sanctuary is also a haven for desert foxes, striped hyenas, jackals, blackbucks, and thousands of migratory flamingos and pelicans that congregate around seasonal water bodies and Bajana lake in the winter.',
    category: 'Sanctuaries',
    categorySlug: 'sanctuaries',
    region: 'North Gujarat',
    location: { district: 'Surendranagar', state: 'Gujarat', latitude: 23.3333, longitude: 71.5 },
    historyOrGeography: 'Established in 1973 across the Little Rann of Kutch salt basin. The flats flood during the monsoon and dry into a cracked white saline crust during winter.',
    bestTimeToVisit: 'October to March (Pleasant daytime temperatures, accessible safari routes)',
    mainAttractions: [
      'Open jeep safaris tracking wild ass herds galloping across cracked salt flats',
      'Bajana and Nawa Talao wetlands hosting thousands of wintering flamingos',
      'Desert fox and nilgai sightings on elevated vegetation mounds (bets)',
      'Traditional salt harvesting by Agariya communities in the Rann'
    ],
    suggestedActivities: [
      'Cross-desert 4x4 jeep safari with knowledgeable naturalist drivers',
      'Telephoto wildlife photography against endless mirage horizons',
      'Birdwatching for greater flamingos, pelicans, and desert coursers',
      'Learning about traditional solar salt crystal farming from Agariyas'
    ],
    nearbyDestinations: ['Modhera Sun Temple', 'Patan Rani ki Vav', 'Dhrangadhra Stone Heritage', 'Zinzuwada Fort'],
    images: getDbImages('wild-ass-sanctuary-little-rann'),
    featured: true,
    rating: 4.8,
    entryFee: 'Permit ₹400-₹600 per vehicle + forest guide charges',
    timings: 'Safaris: 6:30 AM - 10:30 AM, 3:30 PM - 6:30 PM'
  },
  {
    name: 'Kutch Desert Wildlife Sanctuary',
    slug: 'kutch-desert-wildlife-sanctuary',
    tagline: 'World-Famous "Flamingo City" in the Great Rann Saline Wilderness',
    shortDescription: 'Enormous 7,506 sq km sanctuary in the Great Rann encompassing Flamingo City, fossil beds, and prehistoric Harappan island settings.',
    description: 'Encompassing over 7,500 square kilometers in the Great Rann of Kutch, this is the largest wildlife sanctuary in the state of Gujarat. Known worldwide for housing the legendary \'Flamingo City\'—one of the largest natural breeding grounds of greater flamingos in Asia—the sanctuary transforms seasonally from an inland sea during the monsoon to an endless glittering salt desert in winter.',
    detailedDescription: 'Flamingo City on the mudflat mud islands accommodates hundreds of thousands of nesting birds laying eggs in conical mud mounds. Beyond flamingos, the sanctuary provides crucial habitat for spiny-tailed lizards, desert monitor lizards, striped hyenas, and wolves. The sanctuary also encircles Khadir Bet, the island site of the UNESCO World Heritage Harappan metropolis of Dholavira.',
    category: 'Sanctuaries',
    categorySlug: 'sanctuaries',
    region: 'Kutch',
    location: { district: 'Kutch', state: 'Gujarat', latitude: 23.9554, longitude: 70.3644 },
    historyOrGeography: 'Notified in 1986 across the northern border of Kutch bordering Pakistan. The saline marsh covers fossiliferous Jurassic rock formations.',
    bestTimeToVisit: 'November to February (Cool desert winter, breeding flamingo flocks)',
    mainAttractions: [
      'Flamingo City breeding grounds hosting pink oceans of flamingos',
      'Endless glittering white expanse of the Great Rann salt desert',
      'Fossil Park on Khadir Bet displaying Jurassic ammonite fossils',
      'Proximity to ancient Harappan ruins at Dholavira'
    ],
    suggestedActivities: [
      'Expedition to Khadir Bet island across the modern \'Road to Heaven\' highway',
      'Birding for desert species including cream-coloured courser and hoopoe lark',
      'Exploring Jurassic geological formations and marine fossil beds',
      'Touring Dholavira UNESCO Harappan city'
    ],
    nearbyDestinations: ['Dholavira Harappan City', 'White Rann Dhordo', 'Kalo Dungar Black Hill', 'Bhuj'],
    images: getDbImages('kutch-desert-wildlife-sanctuary'),
    featured: true,
    rating: 4.8,
    entryFee: '₹100 (Indians) / ₹500 (Foreigners) + vehicle permit',
    timings: '6:00 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Jessore Sloth Bear Sanctuary',
    slug: 'jessore-sloth-bear-sanctuary',
    tagline: 'Rugged Aravalli Foothills Sanctuary Dedicated to Sloth Bears',
    shortDescription: 'Forested hills spanning 180 sq km in Banaskantha sheltering the endangered Indian sloth bear, leopards, and 400+ medicinal plants.',
    description: 'Jessore Sloth Bear Sanctuary is located in the rugged Aravalli hill ranges of Banaskantha district, adjacent to the Rajasthan border. Named after Jessore Hill—the second highest peak in Gujarat at 1,075 meters—the sanctuary preserves a vital forested ecosystem of dry deciduous trees, thorny scrub, and wild Mahua trees dedicated to protecting the vulnerable Indian sloth bear.',
    detailedDescription: 'The sanctuary is home to sloth bears who forage on wild termites, honeycombs, and succulent mahua berries. Leopards, sambars, blue bulls, striped hyenas, and porcupines also roam the rocky ravines. The hilltop features an ancient shrine dedicated to Lord Shiva (Kedarnath Mahadev) and panoramic trekking trails overlooking the Thar desert fringes.',
    category: 'Sanctuaries',
    categorySlug: 'sanctuaries',
    region: 'North Gujarat',
    location: { district: 'Banaskantha', state: 'Gujarat', latitude: 24.4695, longitude: 72.5489 },
    historyOrGeography: 'Established in 1989 across 180 square kilometers. The rocky terrain belongs to the ancient metamorphic Aravalli orogenic belt.',
    bestTimeToVisit: 'October to March (Pleasant weather for hill trekking)',
    mainAttractions: [
      'Sloth bear habitat conservation trails among Mahua forests',
      'Panoramic summit views from Jessore Hill (1,075 m)',
      'Historic Kedarnath Mahadev Temple nestled in deep mountain ravines',
      'Rich biodiversity of indigenous medicinal plants and flora'
    ],
    suggestedActivities: [
      'Nature trekking to the Kedarnath temple ravine with forest guides',
      'Birding for red spurfowl, painted francolin, and Indian pitta',
      'Botanical exploration of indigenous medicinal herbs',
      'Visiting the nearby holy Ambaji Temple'
    ],
    nearbyDestinations: ['Ambaji Temple', 'Kumbhariya Jain Temples', 'Mount Abu', 'Palanpur Heritage'],
    images: getDbImages('jessore-sloth-bear-sanctuary'),
    featured: false,
    rating: 4.6,
    entryFee: '₹50 (Indians) / ₹250 (Foreigners) + vehicle fee',
    timings: '7:00 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Shoolpaneshwar Wildlife Sanctuary',
    slug: 'shoolpaneshwar-wildlife-sanctuary',
    tagline: 'Lush Forested Hills and Waterfalls Surrounding the Narmada Gorge',
    shortDescription: 'Verdant 607 sq km deciduous reserve near the Statue of Unity with thick bamboo forests, waterfalls, and rich tribal heritage.',
    description: 'Encompassing over 607 square kilometers of undulating hills in the Western Satpura range of Narmada district, Shoolpaneshwar Wildlife Sanctuary is a scenic wilderness of dense teak forests, bamboo groves, and cascading mountain streams. Originally established to protect sloth bears, it now safeguards a rich biodiversity hub surrounding the historic Narmada River basin.',
    detailedDescription: 'The sanctuary hosts leopards, barking deer, flying squirrels, pangolins, and four-horned antelopes. Flowing through dramatic river gorges and rocky cascades like Zarwani Falls, the reserve offers lush eco-campsites, tribal Vasava hamlets, and pristine nature trails only minutes away from the iconic Statue of Unity.',
    category: 'Sanctuaries',
    categorySlug: 'sanctuaries',
    region: 'Central Gujarat',
    location: { district: 'Narmada', state: 'Gujarat', latitude: 21.7167, longitude: 73.7833 },
    historyOrGeography: 'Originally named \'Dumkhal Sanctuary\' in 1982 and expanded to 607 sq km in 1989. The sanctuary takes its name from the ancient Shoolpaneshwar Shiva temple.',
    bestTimeToVisit: 'September to March (Lush green post-monsoon waterfalls and cool weather)',
    mainAttractions: [
      'Zarwani Waterfalls plunging through scenic rock gorges',
      'Dense bamboo groves and tall teak forests of the Satpura range',
      'Panoramic viewpoints overlooking the Narmada River reservoir',
      'Eco-tourism nature camps at Zarwani and Sagai'
    ],
    suggestedActivities: [
      'Trekking to Zarwani waterfall pools through shady forest trails',
      'Birdwatching for gray hornbills, paradise flycatchers, and raptors',
      'Combining wilderness trekking with a tour of the Statue of Unity',
      'Experiencing authentic tribal cuisine and handicrafts'
    ],
    nearbyDestinations: ['Statue of Unity', 'Zarwani Falls', 'Sardar Sarovar Dam', 'Valley of Flowers Kevadia'],
    images: getDbImages('shoolpaneshwar-wildlife-sanctuary'),
    featured: true,
    rating: 4.7,
    entryFee: '₹20-₹40 per person + vehicle permit fee',
    timings: '6:00 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Barda Wildlife Sanctuary',
    slug: 'barda-wildlife-sanctuary',
    tagline: 'Rugged Saurashtra Hills Prepared as the Second Home for Asiatic Lions',
    shortDescription: 'Hilly sanctuary spanning 192 sq km near Porbandar with dense acacia woodlands, river streams, and active lion rehabilitation.',
    description: 'Located roughly 15 kilometers from coastal Porbandar, Barda Wildlife Sanctuary covers 192 square kilometers across undulating hills and river valleys. Dominated by southern tropical dry deciduous forest, euphorbia scrub, and dense bamboo clusters, Barda has long been cultivated by the Gujarat Forest Department as a natural second sanctuary home for Asiatic lions from Gir.',
    detailedDescription: 'The sanctuary is bisected by the Bileshvary and Joghri rivers, with scenic dams like Khambala and Fodara creating lush waterbodies for wildlife. In 2023, male lions naturally dispersed into Barda from Gir, marking a historic return of lions to Barda after 143 years. The hills also support leopards, wolves, chital, and over 650 plant species.',
    category: 'Sanctuaries',
    categorySlug: 'sanctuaries',
    region: 'Saurashtra',
    location: { district: 'Porbandar', state: 'Gujarat', latitude: 21.845, longitude: 69.75 },
    historyOrGeography: 'Established in 1979; historically used as a private hunting preserve of the princely states of Ranavav and Jamnagar. Barda Hills rise to 635 meters.',
    bestTimeToVisit: 'November to March (Pleasant climate, verdant hill views)',
    mainAttractions: [
      'Scenic Khambala and Fodara water reservoirs hosting aquatic life',
      'Natural lion corridors and leopard habitats in deep hilly ravines',
      'Historic Kileshwar Mahadev temple deep inside the forest',
      'Rare medicinal flora and traditional Maldhari cattle settlements'
    ],
    suggestedActivities: [
      'Forest nature trail trekking towards Kileshwar Mahadev temple',
      'Birding around Khambala Dam for spot-billed ducks and storks',
      'Landscape photography of rugged Saurashtra hill ridges',
      'Visiting nearby Porbandar coastal heritage sites'
    ],
    nearbyDestinations: ['Porbandar Kirti Mandir', 'Madhavpur Beach', 'Gaga Sanctuary', 'Dwarka'],
    images: getDbImages('barda-wildlife-sanctuary'),
    featured: false,
    rating: 4.5,
    entryFee: '₹40 (Indians) / ₹200 (Foreigners)',
    timings: '7:00 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Ratanmahal Sloth Bear Sanctuary',
    slug: 'ratanmahal-sloth-bear-sanctuary',
    tagline: 'High Plateau Mahua Woodlands on the Madhya Pradesh Border',
    shortDescription: 'Tranquil sanctuary in Dahod district spanning 55 sq km on an elevated plateau, hosting dense sloth bear populations and the origin of the Panam River.',
    description: 'Perched on an elevated plateau in Dahod district near the border of Madhya Pradesh, Ratanmahal Sloth Bear Sanctuary covers 55 square kilometers of dense teak and Mahua trees. The sanctuary boasts Gujarat\'s highest density of sloth bears, who flourish due to an abundance of Mahua trees yielding sweet, intoxicating blossoms and fruits each spring.',
    detailedDescription: 'The sanctuary is the origin point of the Panam River, which carves scenic gorges through the hills. From the Mira Falls and the Ratanmahal sunset point, visitors can enjoy expansive views stretching across the forest canopy into neighbouring Madhya Pradesh. The reserve is also home to leopards, four-horned antelopes, civets, and vibrant forest birdlife.',
    category: 'Sanctuaries',
    categorySlug: 'sanctuaries',
    region: 'Central Gujarat',
    location: { district: 'Dahod', state: 'Gujarat', latitude: 22.75, longitude: 74.15 },
    historyOrGeography: 'Declared a wildlife sanctuary in 1982. The hill plateau forms the catchment area of the Panam and Orsang rivers.',
    bestTimeToVisit: 'October to March (Post-monsoon greenery and spring Mahua blossom)',
    mainAttractions: [
      'High-density sloth bear population foraging along forest trails',
      'Panoramic sunset viewpoints from the edge of the Ratanmahal plateau',
      'Scenic Mira Falls cascading into deep rocky gorges',
      'Kanjeta eco-campsite nestled amidst teak and bamboo groves'
    ],
    suggestedActivities: [
      'Guided trekking to the Ratanmahal hill plateau viewpoint',
      'Birdwatching for emerald doves, flycatchers, and crested serpent eagles',
      'Camping overnight at the Kanjeta forest eco-tourism lodge',
      'Exploring indigenous tribal Rathwa culture and Pithora wall art'
    ],
    nearbyDestinations: ['Champaner-Pavagadh', 'Dahod Heritage', 'Vadodara', 'Chhota Udepur'],
    images: getDbImages('ratanmahal-sloth-bear-sanctuary'),
    featured: false,
    rating: 4.6,
    entryFee: '₹30 (Indians) / ₹150 (Foreigners)',
    timings: '7:00 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Porbandar Bird Sanctuary',
    slug: 'porbandar-bird-sanctuary',
    tagline: 'Unique Urban Wetland Oasis in the Heart of the Coastal City',
    shortDescription: 'One of India\'s most unique bird sanctuaries covering an urban freshwater wetland where flamingos, pelicans, and storks nest amidst city life.',
    description: 'Porbandar Bird Sanctuary is a rare biological jewel: a fully protected 1-square-kilometer freshwater lake sanctuary situated directly in the heart of Porbandar city. Despite its compact urban perimeter, it serves as an indispensable roosting and feeding habitat for thousands of migratory birds that flock to Saurashtra during winter.',
    detailedDescription: 'The sanctuary provides a safe nesting sanctuary for greater and lesser flamingos, Dalmatian pelicans, white storks, avocets, whistling teals, and little cormorants. Elevated walking paths and shaded hides around the perimeter allow visitors and school students to witness avian wildlife up close without disturbing their feeding rhythms.',
    category: 'Sanctuaries',
    categorySlug: 'sanctuaries',
    region: 'Saurashtra',
    location: { district: 'Porbandar', state: 'Gujarat', latitude: 21.6417, longitude: 69.6293 },
    historyOrGeography: 'Declared a bird sanctuary in 1988 under the Wildlife Protection Act. It stands as a testament to harmonious urban human-wildlife co-existence.',
    bestTimeToVisit: 'November to February (Maximum concentration of migratory birds)',
    mainAttractions: [
      'Dense colonies of greater and lesser flamingos wading in shallow water',
      'Dalmatian pelicans and spoonbills feeding close to viewing decks',
      'Accessible paved walking perimeter suitable for all age groups',
      'Close walking distance to Mahatma Gandhi\'s birthplace at Kirti Mandir'
    ],
    suggestedActivities: [
      'Morning bird photography from shoreline viewing hides',
      'Binocular bird identification with local birding guides',
      'Walking from the sanctuary to Kirti Mandir and Chowpati Beach',
      'Educational nature tours for photography enthusiasts'
    ],
    nearbyDestinations: ['Kirti Mandir', 'Madhavpur Beach', 'Barda Sanctuary', 'Dwarka'],
    images: getDbImages('porbandar-bird-sanctuary'),
    featured: false,
    rating: 4.4,
    entryFee: '₹20 (Entry fee)',
    timings: '6:30 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Gaga Wildlife Sanctuary',
    slug: 'gaga-wildlife-sanctuary',
    tagline: 'Coastal Grassland Habitat of the Great Indian Bustard and Florican',
    shortDescription: 'Protected coastal grassland and scrub reserve spanning 3.3 sq km in Devbhumi Dwarka sheltering endangered bustards, wolves, and desert cats.',
    description: 'Located in the Kalyanpur taluka of Devbhumi Dwarka district, Gaga Wildlife Sanctuary is a vital coastal grassland and scrub reserve covering 3.3 square kilometers. Established primarily to protect the critically endangered Great Indian Bustard (Godavan) and the Lesser Florican, the sanctuary safeguards open saline grasslands bordering the Arabian Sea.',
    detailedDescription: 'The sanctuary features flat saline grassland (vidis) interspersed with Capparis and Salvadora scrub. It provides vital foraging grounds for endangered terrestrial raptors, Indian wolves, golden jackals, jungle cats, and migratory harriers. Its open horizons and coastal breezes make it an important conservation outpost in western Saurashtra.',
    category: 'Sanctuaries',
    categorySlug: 'sanctuaries',
    region: 'Saurashtra',
    location: { district: 'Devbhumi Dwarka', state: 'Gujarat', latitude: 22.1833, longitude: 69.3167 },
    historyOrGeography: 'Declared a wildlife sanctuary in 1988 across 332.87 hectares. Situated on the coastal belt near the Gulf of Kutch entrance.',
    bestTimeToVisit: 'October to February (Moderate coastal temperatures, active raptor season)',
    mainAttractions: [
      'Coastal grassland biotope supporting rare terrestrial birds',
      'Habitat of the endangered Lesser Florican and Great Indian Bustard',
      'Indian wolves, jackals, and desert hares roaming the vidis',
      'Vast quiet horizons free from commercial tourist crowds'
    ],
    suggestedActivities: [
      'Grassland birding with specialized local ornithologists',
      'Raptor and harrier photography during morning light',
      'Studying coastal grassland flora and conservation challenges',
      'Combining with visits to Dwarka and Shivrajpur Beach'
    ],
    nearbyDestinations: ['Dwarkadhish Temple', 'Shivrajpur Beach', 'Barda Sanctuary', 'Khijadiya Sanctuary'],
    images: getDbImages('gaga-wildlife-sanctuary'),
    featured: false,
    rating: 4.3,
    entryFee: '₹20 (Entry fee)',
    timings: '7:00 AM - 6:00 PM (Daily)'
  }
];
