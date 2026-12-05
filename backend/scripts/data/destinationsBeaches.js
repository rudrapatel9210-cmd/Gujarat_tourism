const { getDbImages } = require('./destinationImagesMap');

module.exports = [
  {
    name: 'Shivrajpur Beach',
    slug: 'shivrajpur-beach',
    tagline: 'Prestigious Blue Flag Certified White Sand Shore Near Dwarka',
    shortDescription: 'Internationally accredited pristine beach with turquoise Arabian Sea waters, powder-white sands, and eco-friendly amenities.',
    description: 'Shivrajpur Beach is one of India\'s few beaches honored with the coveted international \'Blue Flag\' certification for immaculate environmental standards, cleanliness, and safety. Situated 12 kilometers north of holy Dwarka, this crescent-shaped beach boasts crystal-clear azure waters, gentle waves, and fine white sands ideal for swimming and family recreation.',
    detailedDescription: 'Developed under sustainable coastal tourism guidelines, Shivrajpur offers solar-powered amenities, changing facilities, wheelchair access, and a clean promenade. The calm coastal waters are safe for swimming, snorkeling, scuba diving, and boat rides to view dolphins, offering a world-class beach retreat adjacent to holy pilgrim sites.',
    category: 'Beaches',
    categorySlug: 'beaches',
    region: 'Saurashtra',
    location: { district: 'Devbhumi Dwarka', state: 'Gujarat', latitude: 22.3328, longitude: 68.9567 },
    historyOrGeography: 'Awarded the international Blue Flag certification in 2020 by the Foundation for Environmental Education (FEE) Denmark. Located on the westernmost Saurashtra coastline.',
    bestTimeToVisit: 'October to April (Pleasant coastal breezes, clear sea visibility)',
    mainAttractions: [
      'Pristine Blue Flag certified white sandy beach shoreline',
      'Scuba diving and snorkeling among shallow rocky marine formations',
      'Dolphin sighting boat excursions in open sea waters',
      'Water sports including jet skis, banana boats, and speedboats'
    ],
    suggestedActivities: [
      'Swimming in certified safe swimming zones with trained lifeguards',
      'Coastal photography during golden Arabian Sea sunsets',
      'Scuba diving and marine life observation',
      'Combining relaxation with temple worship at Dwarkadhish'
    ],
    nearbyDestinations: ['Dwarkadhish Temple', 'Bet Dwarka', 'Nageshwar Jyotirlinga', 'Okha Port'],
    images: getDbImages('shivrajpur-beach'),
    featured: true,
    rating: 4.8,
    entryFee: '₹30 per adult; water sports and scuba diving charges extra',
    timings: '7:00 AM - 7:00 PM (Daily)'
  },
  {
    name: 'Mandvi Beach',
    slug: 'mandvi-beach',
    tagline: 'Historic Port Shore with Towering Windmills and Royal Palaces',
    shortDescription: 'Golden sand beach of Kutch celebrated for historic 400-year-old wooden shipbuilding yards, camel rides, and the Vijay Vilas estate.',
    description: 'Located in the historic port town of Mandvi on the Gulf of Kutch, Mandvi Beach features expansive golden sands kissed by rolling Arabian Sea waves. Backed by towering wind farm turbines and tranquil casuarina groves, the beach has been a maritime trade hub since 1580 when King Khengarji I founded the port.',
    detailedDescription: 'Visitors can enjoy camel rides, horse galloping across the wet sand, parasailing, and kite flying. Adjacent to the beach is the Rukmavati River where master craftsmen still hand-build massive wooden ocean-going dhow boats using traditional 400-year-old techniques. Nearby Vijay Vilas Palace adds royal grandeur to the coastal horizon.',
    category: 'Beaches',
    categorySlug: 'beaches',
    region: 'Kutch',
    location: { district: 'Kutch', state: 'Gujarat', latitude: 22.8252, longitude: 69.3524 },
    historyOrGeography: 'Founded in the 16th century by the Cutch rulers as an international spice and cotton port trading with Zanzibar, Muscat, and East Africa.',
    bestTimeToVisit: 'October to March (Cool desert-sea winter climate)',
    mainAttractions: [
      'Endless golden sands lined with modern wind farm turbines',
      '400-year-old active wooden shipbuilding (vahanoti) yards on Rukmavati river',
      'Camel safaris and horse riding along the tidal waters',
      'Scenic views of nearby Vijay Vilas Palace coastal estate'
    ],
    suggestedActivities: [
      'Riding decorated camels along the vast tidal sand flats',
      'Photographing master shipwrights crafting teak dhow vessels',
      'Tasting authentic Kutchi dabeli at beach promenade stalls',
      'Water sports including parasailing and quad bike rides'
    ],
    nearbyDestinations: ['Vijay Vilas Palace', 'Bhuj Historic Town', 'Dholavira', 'White Rann of Kutch'],
    images: getDbImages('mandvi-beach'),
    featured: true,
    rating: 4.7,
    entryFee: 'Free entry (Activity charges payable directly to operators)',
    timings: '6:00 AM - 9:00 PM (Daily)'
  },
  {
    name: 'Dumas Beach',
    slug: 'dumas-beach',
    tagline: 'Iconic Black Sand Shoreline and Culinary Hub of Surat',
    shortDescription: 'Famous urban beach renowned for unique black iron-rich sands, wide sunset vistas, and legendary Surati street food delicacies.',
    description: 'Situated 21 kilometers southwest of Surat city along the Arabian Sea, Dumas Beach is famed for its distinctly dark, blackish sands rich in iron minerals. A beloved recreational haven for South Gujarat, the beach combines expansive tidal expanses with a vibrant culinary culture that attracts thousands of families and food enthusiasts.',
    detailedDescription: 'The beach promenade is celebrated across Gujarat for delectable local delicacies including piping-hot lashkari tamata bhajiya (tomato fritters), corn bhajiya, rasiya dhokla, and fresh coconut water. Strolling along the shoreline during golden hour provides striking sunset silhouettes against the dark sand and rolling coastal tides.',
    category: 'Beaches',
    categorySlug: 'beaches',
    region: 'South Gujarat',
    location: { district: 'Surat', state: 'Gujarat', latitude: 21.0858, longitude: 72.7094 },
    historyOrGeography: 'Located at the mouth of the Tapi River where it meets the Arabian Sea. The dark color is caused by high concentrations of iron oxide and volcanic basalt sand.',
    bestTimeToVisit: 'October to March (Pleasant evening coastal breeze)',
    mainAttractions: [
      'Distinctive black mineral-rich coastal sands',
      'Vibrant Surati street food stalls serving legendary bhajiyas',
      'Panoramic Arabian Sea sunset viewpoints',
      'Historic Dariya Ganesh Temple located right by the shore'
    ],
    suggestedActivities: [
      'Evening leisurely walk along the vast dark sand shoreline',
      'Food tasting of authentic Surati tomato bhajiyas and gola',
      'Sunset photography of the Arabian Sea horizon',
      'Visiting the nearby Dariya Ganesh Temple'
    ],
    nearbyDestinations: ['Surat Diamond Bourse', 'Suvali Beach', 'Dandi Beach Memorial', 'Dutch Garden Surat'],
    images: getDbImages('dumas-beach'),
    featured: false,
    rating: 4.4,
    entryFee: 'Free entry',
    timings: '6:00 AM - 10:00 PM (Daily)'
  },
  {
    name: 'Somnath Beach',
    slug: 'somnath-beach',
    tagline: 'Sacred Oceanfront Promenade at the Feet of the Eternal Shrine',
    shortDescription: 'Spiritual seaside promenade where crashing Arabian Sea waves meet the sandstone spires of the sacred Somnath Jyotirlinga.',
    description: 'Somnath Beach lies adjacent to the magnificent first Jyotirlinga shrine of Lord Shiva in Prabhas Patan. While strong sea currents make swimming inadvisable, the expansive paved beach promenade, manicured lawns, and crashing breakers provide a sublime spiritual setting that connects devotional pilgrims with the eternal rhythm of the ocean.',
    detailedDescription: 'The beach features the sacred Triveni Sangam (confluence of Hiran, Kapila, and Saraswati rivers) nearby. In the evening, the sound of temple bells and evening aarti chimes harmonizes with the thunderous roar of the Arabian Sea breakers, accompanied by a popular sound and light show projected against the temple ramparts.',
    category: 'Beaches',
    categorySlug: 'beaches',
    region: 'Saurashtra',
    location: { district: 'Gir Somnath', state: 'Gujarat', latitude: 20.8878, longitude: 70.4011 },
    historyOrGeography: 'Located at Prabhas Patan on the southern coast of Saurashtra. The historic temple and its coastal wall have withstood waves and invasions for millennia.',
    bestTimeToVisit: 'October to March (Crisp ocean breeze and pleasant temple tours)',
    mainAttractions: [
      'Panoramic ocean views directly framing the grand Somnath Temple',
      'Triveni Sangam holy river confluence where pilgrims offer prayers',
      'Spectacular evening Sound and Light show on temple history',
      'Spacious paved coastal promenade with seating and ocean viewing gazebos'
    ],
    suggestedActivities: [
      'Evening meditation listening to ocean waves and evening aarti bells',
      'Walking along the scenic seafront promenade',
      'Visiting the Triveni Sangam and sacred Dehotsarg Teerth',
      'Camel and horse rides along designated safe beach sands'
    ],
    nearbyDestinations: ['Somnath Temple', 'Bhalka Tirth', 'Gir National Park', 'Diu Island'],
    images: getDbImages('somnath-beach'),
    featured: false,
    rating: 4.8,
    entryFee: 'Free entry (Temple entrance free; Sound & Light show ₹30)',
    timings: '6:00 AM - 9:30 PM (Daily)'
  },
  {
    name: 'Madhavpur Beach',
    slug: 'madhavpur-beach',
    tagline: 'Idyllic Turquoise Coast Fringed by Lush Coconut Groves',
    shortDescription: 'One of Gujarat\'s most scenic coastal stretches, featuring turquoise waters, soft golden sand, coconut plantations, and vibrant folk fairs.',
    description: 'Madhavpur Ghed is an idyllic coastal village situated along the national highway between Porbandar and Veraval. Blessed with an unbroken coastline of turquoise waters, soft yellow sands, and dense coconut palm groves hugging the shore, Madhavpur is celebrated as one of Gujarat\'s cleanest and most naturally picturesque beaches.',
    detailedDescription: 'According to Hindu legends, Lord Krishna married Queen Rukmini at Madhavpur, commemorated annually during the famous Madhavpur Fair (Mela) with vibrant tribal music and dances from Northeast India. The open highway running immediately alongside the sea offers one of the most stunning coastal drives in Western India.',
    category: 'Beaches',
    categorySlug: 'beaches',
    region: 'Saurashtra',
    location: { district: 'Porbandar', state: 'Gujarat', latitude: 21.2541, longitude: 69.9622 },
    historyOrGeography: 'Located on the southwest Saurashtra littoral. Renowned in mythology as the wedding place of Krishna and Rukmini, celebrated since ancient times.',
    bestTimeToVisit: 'October to March (Special: Chaitra month Madhavpur Mela in April)',
    mainAttractions: [
      'Scenic coastal highway driving alongside the Arabian Sea',
      'Endless groves of coconut and date palms reaching the water\'s edge',
      'Historic 15th-century Madhavraiji Temple complex',
      'Green sea turtle nesting conservation projects along the dunes'
    ],
    suggestedActivities: [
      'Driving along the scenic marine coastal highway',
      'Relaxing in shaded coconut groves with fresh tender coconut water',
      'Coastal photography of dramatic surf and palm reflections',
      'Visiting the Rukmini-Krishna temple and artisan fairgrounds'
    ],
    nearbyDestinations: ['Porbandar Kirti Mandir', 'Somnath Temple', 'Gir National Park', 'Chorwad Beach'],
    images: getDbImages('madhavpur-beach'),
    featured: true,
    rating: 4.7,
    entryFee: 'Free entry',
    timings: 'Open 24 hours (Daylight visits recommended)'
  },
  {
    name: 'Tithal Beach',
    slug: 'tithal-beach',
    tagline: 'South Gujarat\'s Popular Black Sand Leisure Retreat',
    shortDescription: 'Beloved coastal getaway near Valsad with dark therapeutic sands, gentle sea breeze, Swaminarayan temple, and waterfront park.',
    description: 'Located 4 kilometers from Valsad, Tithal Beach is a popular South Gujarat seaside retreat known for its therapeutic fine black sand and breezy Arabian Sea coast. Sheltered by swaying casuarina trees and newly modernized with clean promenades, Tithal offers a peaceful seaside escape within easy reach from Mumbai and Surat.',
    detailedDescription: 'The beach is anchored by two prominent seaside spiritual complexes: the grand red-stone Swaminarayan Temple and the peaceful Sai Baba Temple overlooking the water. A modern illuminated seaside promenade features parks, children\'s play zones, and street food stalls serving local bhajiya, sweet corn, and ice cream.',
    category: 'Beaches',
    categorySlug: 'beaches',
    region: 'South Gujarat',
    location: { district: 'Valsad', state: 'Gujarat', latitude: 20.6017, longitude: 72.9038 },
    historyOrGeography: 'Situated in Valsad district along the Arabian Sea. The dark sand contains natural iron and heavy mineral deposits washed down from Western Ghat rivers.',
    bestTimeToVisit: 'October to March (Pleasant weather, ideal evening temperatures)',
    mainAttractions: [
      'Sprawling black sand shore lined with casuarina trees',
      'Magnificent red-sandstone Swaminarayan Temple overlooking the sea',
      'Shirdi Sai Baba coastal temple and meditation prayer hall',
      'Modern illuminated seaside promenade and children\'s playground'
    ],
    suggestedActivities: [
      'Evening leisurely walk along the paved coastal promenade',
      'Spiritual visit to the Swaminarayan and Sai Baba oceanfront shrines',
      'Enjoying hot sweet corn and local spicy snacks at sunset',
      'Weekend family picnic under shaded seaside trees'
    ],
    nearbyDestinations: ['Daman Beaches', 'Dharampur Lady Wilson Museum', 'Wilson Hills', 'Udvada Zoroastrian Atash Behram'],
    images: getDbImages('tithal-beach'),
    featured: false,
    rating: 4.5,
    entryFee: 'Free entry',
    timings: '6:00 AM - 10:00 PM (Daily)'
  },
  {
    name: 'Suvali Beach',
    slug: 'suvali-beach',
    tagline: 'Historic Shore of the 1612 Naval Battle of Swally',
    shortDescription: 'Quiet black sand beach near Hazira rich in maritime history, being the historic 17th-century anchoring berth of the East India Company.',
    description: 'Located near Hazira around 25 kilometers from Surat, Suvali Beach is an expansive, tranquil black sand beach steeped in profound global history. In 1612, the waters off this shore witnessed the historic Battle of Swally, in which the British East India Company defeated the Portuguese fleet, paving the way for the rise of British maritime presence in India.',
    detailedDescription: 'Far quieter than neighbouring Dumas, Suvali offers vast expanses of dark sand dunes, gentle waves, and soothing sea breezes. It is an ideal escape for travelers seeking solitude, coastal photography, and deep historical reflection away from urban crowds.',
    category: 'Beaches',
    categorySlug: 'beaches',
    region: 'South Gujarat',
    location: { district: 'Surat', state: 'Gujarat', latitude: 21.1645, longitude: 72.6453 },
    historyOrGeography: 'Historically known as Swally or Suvali. Site of the 1612 Battle of Swally between Captain Thomas Best\'s British ships and the Portuguese navy.',
    bestTimeToVisit: 'October to February (Cool winter sea breeze)',
    mainAttractions: [
      'Historic 1612 maritime heritage location of the Battle of Swally',
      'Expansive uncrowded dark sand dunes and sweeping coastline',
      'Serene undisturbed Arabian Sea sunset views',
      'Diverse shorebird sightings along the coastal shallows'
    ],
    suggestedActivities: [
      'Quiet coastal walking and contemplation along the uncrowded shore',
      'Historical exploration of early Indian trade roots',
      'Golden hour sunset photography across wide sand flats',
      'Beachside yoga and meditation'
    ],
    nearbyDestinations: ['Dumas Beach', 'Surat Dutch Garden', 'Dandi Beach Memorial', 'Hazira Port'],
    images: getDbImages('suvali-beach'),
    featured: false,
    rating: 4.3,
    entryFee: 'Free entry',
    timings: '6:00 AM - 7:00 PM (Daylight hours recommended)'
  },
  {
    name: 'Chorwad Beach',
    slug: 'chorwad-beach',
    tagline: 'Dramatic Rocky Cliffs and Nawab\'s Historic Summer Palace',
    shortDescription: 'Scenic rugged beach featuring dramatic rocky cliff formations, crashing waves, and the elegant historic Palace of the Nawab of Junagadh.',
    description: 'Chorwad Beach is a picturesque coastal destination located in Junagadh district along the Saurashtra coast. Known for its dramatic rocky shoreline, crashing waves, and distinctive seaside cliffs, Chorwad was once the serene summer getaway of the Nawabs of Junagadh who constructed a grand coastal palace here in 1928.',
    detailedDescription: 'The beach features rugged limestone cliffs that offer breathtaking vantage points to watch powerful ocean breakers crash into the rocks. While strong rip currents make the sea unsafe for swimming, the dramatic coastal topography, cooling sea spray, and historic royal palace grounds provide a captivating seaside retreat.',
    category: 'Beaches',
    categorySlug: 'beaches',
    region: 'Saurashtra',
    location: { district: 'Junagadh', state: 'Gujarat', latitude: 20.9996, longitude: 70.2185 },
    historyOrGeography: 'Developed in the late 1920s by Nawab Mahabat Khan III of Junagadh as a royal summer retreat. Characterized by rocky coastal limestone geology.',
    bestTimeToVisit: 'October to March (Comfortable coastal winter climate)',
    mainAttractions: [
      'Historic 1928 Summer Palace built by the Nawab of Junagadh',
      'Dramatic coastal rocky cliffs and crashing sea breakers',
      'Panoramic ocean vista points along the elevated shore',
      'Traditional Saurashtra coastal fishing villages'
    ],
    suggestedActivities: [
      'Admiring the majestic sea-facing architecture of the Nawab\'s palace',
      'Cliff-top photography of dramatic wave splashes during high tide',
      'Long strolls along the coastal path enjoying fresh sea breezes',
      'Exploring nearby historic Somnath and Veraval ports'
    ],
    nearbyDestinations: ['Somnath Temple', 'Veraval Fishery Port', 'Madhavpur Beach', 'Gir National Park'],
    images: getDbImages('chorwad-beach'),
    featured: false,
    rating: 4.4,
    entryFee: 'Free entry',
    timings: '6:00 AM - 7:00 PM (Daily)'
  }
];
