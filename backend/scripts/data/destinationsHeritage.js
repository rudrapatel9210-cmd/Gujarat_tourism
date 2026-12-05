const { getDbImages } = require('./destinationImagesMap');

module.exports = [
  {
    name: 'Rani ki Vav (Queen\'s Stepwell)',
    slug: 'rani-ki-vav',
    tagline: '11th-Century Subterranean Masterpiece of Maru-Gurjara Architecture',
    shortDescription: 'UNESCO World Heritage subterranean stepwell featuring seven stepped terraces adorned with 500+ intricate relief sculptures of Lord Vishnu.',
    description: 'Rani ki Vav is an extraordinary inverted temple stepwell built on the banks of the Saraswati River. Designed as an inverted sanctuary honoring water sanctity, it descends through seven levels of stepped galleries featuring more than 500 principal sculptures and a thousand minor ones that combine religious, mythological, and secular imagery in unmatched artistic perfection.',
    detailedDescription: 'Constructed at the height of the Chaulukya (Solanki) dynasty\'s craftsmanship, the monument measures 65 meters long, 20 meters wide, and 28 meters deep. The central focus is the Dasavatara (ten incarnations of Vishnu), alongside striking depictions of apsaras, celestial dancers, and nagkanyas applying makeup. Silted over for centuries by the Saraswati River, its rediscovery and desilting by the ASI revealed pristine carvings virtually untouched by weathering.',
    category: 'Heritage Sites',
    categorySlug: 'heritage-sites',
    region: 'North Gujarat',
    location: { district: 'Patan', state: 'Gujarat', latitude: 23.8589, longitude: 72.1015 },
    historyOrGeography: 'Commissioned around 1063 CE by Queen Udayamati in loving memory of her husband King Bhima I. Located in Patan on the ancient Saraswati river basin, it represents the technical and artistic pinnacle of Indian subterranean water architecture.',
    bestTimeToVisit: 'October to March (Crisp winter sunshine)',
    mainAttractions: [
      'Sheshashayi Vishnu carving resting on the thousand-headed serpent Shesha',
      'Seven stepped subterranean terraces and carved pillared pavilions',
      'Intricate Apsara and Nagkanya stone sculptures',
      'Historic water well shaft at the westernmost extremity'
    ],
    suggestedActivities: [
      'Architectural photography of subterranean light shafts',
      'Guided historical study of Maru-Gurjara iconography',
      'Visiting nearby Patan Patola double-ikat silk heritage weaving workshops',
      'Exploring the ancient Sahastralinga Talav reservoir ruins'
    ],
    nearbyDestinations: ['Modhera Sun Temple', 'Sahastralinga Talav', 'Patan Patola Heritage Museum', 'Bahucharaji'],
    images: getDbImages('rani-ki-vav'),
    featured: true,
    rating: 4.9,
    entryFee: '₹40 (Indians) / ₹600 (Foreign Tourists)',
    timings: '8:00 AM - 6:00 PM (Open daily)'
  },
  {
    name: 'Modhera Sun Temple',
    slug: 'modhera-sun-temple',
    tagline: '11th-Century Solar Marvel with 108 Miniature Shrines on Surya Kund',
    shortDescription: 'Magnificent sandstone temple dedicated to the Sun God Surya, designed so the first equinox rays illuminate the sanctum.',
    description: 'The Sun Temple at Modhera is an architectural masterpiece of the Solanki golden age, built along the Pushpavati River. The temple complex comprises three axially aligned components: the Surya Kund (a grand geometric stepped water reservoir), the Sabha Mandap (hall of religious gatherings with 52 intricately carved pillars representing the weeks of the solar year), and the Guda Mandap (the inner sanctum).',
    detailedDescription: 'Positioned precisely on the Tropic of Cancer, the temple was engineered so that during the solar equinoxes, the first rays of the rising sun traveled through open carved archways directly onto the gold-gemmed crown of the sun idol. The exterior plinth is adorned with continuous friezes of elephants (gajathara), horses (ashvathara), and narrations from the Ramayana and Mahabharata.',
    category: 'Heritage Sites',
    categorySlug: 'heritage-sites',
    region: 'North Gujarat',
    location: { district: 'Mehsana', state: 'Gujarat', latitude: 23.5835, longitude: 72.133 },
    historyOrGeography: 'Built in 1026–27 CE by King Bhimdev I of the Chaulukya dynasty following defensive campaigns. Situated on the knoll above the Pushpavati River in Mehsana.',
    bestTimeToVisit: 'October to March (Special: Uttarardh Mahotsav dance festival in January)',
    mainAttractions: [
      'Surya Kund stepped water reservoir with 108 miniature carved shrines',
      'Sabha Mandap with 52 carved pillars depicting solar cycles and epic tales',
      'Equinox solar orientation architectural alignment',
      'Annual Uttarardh classical dance extravaganza'
    ],
    suggestedActivities: [
      'Photography of stepped geometric water tank reflections',
      'Attending the annual Indian classical dance festival in January',
      'Exploring intricate sandstone friezes and erotic carvings',
      'Viewing evening solar lighting illumination across the stone facade'
    ],
    nearbyDestinations: ['Rani ki Vav', 'Bahucharaji Temple', 'Shankheshwar Jain Temple', 'Mehsana Heritage'],
    images: getDbImages('modhera-sun-temple'),
    featured: true,
    rating: 4.9,
    entryFee: '₹25 (Indians) / ₹300 (Foreign Tourists)',
    timings: '7:00 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Champaner-Pavagadh Archaeological Park',
    slug: 'champaner-pavagadh',
    tagline: 'UNESCO Monumental Confluence of Hindu-Jain Heritage and Sultanate Splendor',
    shortDescription: 'Sprawling archaeological landscape featuring 16th-century Sultanate mosques, medieval fortifications, and the hilltop Kalika Mata Temple.',
    description: 'Champaner-Pavagadh is the only complete and unchanged pre-Mughal Islamic city in India. Set against the dramatic volcanic peak of Pavagadh Hill, the site spans a prehistoric settlement, an 8th-century Hindu hill fortress, and the 16th-century grand royal capital of the Gujarat Sultanate built by Sultan Mahmud Begada.',
    detailedDescription: 'The city showcases an extraordinary synthesis of Hindu and Muslim structural and decorative traditions. Monumental mosques such as the Jama Masjid, with its soaring 30-meter minarets, central octagonal dome, and carved jali lattice screens, sit amidst ancient grain silos, military bastions, water harvesting cisterns, and royal garden palaces.',
    category: 'Heritage Sites',
    categorySlug: 'heritage-sites',
    region: 'Central Gujarat',
    location: { district: 'Panchmahal', state: 'Gujarat', latitude: 22.4833, longitude: 73.5333 },
    historyOrGeography: 'Founded by the Chavda Dynasty in the 8th century, captured and transformed into the royal capital "Muhammadabad" by Sultan Mahmud Begada in 1484 CE.',
    bestTimeToVisit: 'October to March (Lush and pleasant)',
    mainAttractions: [
      'Jama Masjid with monumental carved entrance portal and intricate lattices',
      'Pavagadh Hill Ropeway ascending to the Kalika Mata Temple',
      'Kevada and Nagina mosques featuring exquisite stone carvings',
      'Seven-arched Saat Kaman military battlement viewpoint'
    ],
    suggestedActivities: [
      'Ropeway ride to Pavagadh mountain summit',
      'Walking through medieval Sultanate citadels and pleasure pavilions',
      'Hiking ancient rock-cut stairways and stone fortifications',
      'Birdwatching in the surrounding transitional forest terrain'
    ],
    nearbyDestinations: ['Jambughoda Wildlife Sanctuary', 'Vadodara Heritage Palaces', 'Hathni Mata Waterfall', 'Dakor'],
    images: getDbImages('champaner-pavagadh'),
    featured: true,
    rating: 4.8,
    entryFee: '₹40 (Indians) / ₹600 (Foreign Tourists)',
    timings: '8:30 AM - 5:30 PM (Daily)'
  },
  {
    name: 'Historic City of Ahmedabad',
    slug: 'historic-city-of-ahmedabad',
    tagline: 'India\'s First UNESCO World Heritage City of Pols, Stepwells & Havelis',
    shortDescription: 'Living urban heritage walled city known for centuries-old community pols, birdfeeders (chabutras), and exquisite stone lattice mosques.',
    description: 'Founded in 1411 CE, Ahmedabad represents an exceptional fusion of Islamic architecture and vernacular wooden Gujarati craftsmanship. The walled city on the eastern bank of the Sabarmati is famed for its tightly knit residential quarters called "Pols", featuring self-contained courtyards, rain-harvesting tanks, intricately carved Burma teak havelis, and decorative community birdfeeders.',
    detailedDescription: 'Key monuments include the 1573 Sidi Saiyyed Mosque with its world-famous tree-of-life stone lattice jaali, the grand Jama Masjid, Bhadra Fort, and the Teen Darwaza triumphal arch. By night, historic market squares like Manek Chowk transform into open-air culinary bazaars bustling until midnight.',
    category: 'Heritage Sites',
    categorySlug: 'heritage-sites',
    region: 'Central Gujarat',
    location: { district: 'Ahmedabad', state: 'Gujarat', latitude: 23.0225, longitude: 72.5714 },
    historyOrGeography: 'Founded on 26 February 1411 by Sultan Ahmed Shah on an ancient trading post called Karnavati on the Sabarmati River.',
    bestTimeToVisit: 'October to March (Vibrant cultural festivals)',
    mainAttractions: [
      'Sidi Saiyyed Mosque with intricate Tree-of-Life stone jali screens',
      'Traditional wooden pols with carved balconies and underground rainwater cisterns',
      'Hutheesing Jain Temple crafted in pure white marble',
      'Midnight street dining and gold market at historic Manek Chowk'
    ],
    suggestedActivities: [
      'Taking the official AMC Morning Heritage Walk from Kalupur Swaminarayan Temple',
      'Photographing timber-framed pol houses and community bird-feeders',
      'Relishing midnight Gujarati delicacies at Manek Chowk',
      'Exploring Calico Museum of Textiles and Sabarmati Gandhi Ashram'
    ],
    nearbyDestinations: ['Sabarmati Ashram', 'Adalaj Stepwell', 'Calico Museum', 'Akshardham Gandhinagar'],
    images: getDbImages('historic-city-of-ahmedabad'),
    featured: true,
    rating: 4.8,
    entryFee: 'Free (Individual monuments have nominal entry)',
    timings: 'Accessible 24/7 (Monuments: 8:00 AM - 6:00 PM)'
  },
  {
    name: 'Uparkot Fort',
    slug: 'uparkot-fort',
    tagline: '2,300-Year-Old Mauryan Citadel with Buddhist Caves & Rock-Cut Stepwells',
    shortDescription: 'Ancient stronghold towering over Junagadh with massive ramparts, Buddhist rock-cut monasteries, and subterranean stepwells.',
    description: 'Uparkot Fort is an ancient citadel in Junagadh rising steeply over the Saurashtra plains. Guarded by colossal 20-meter walls and a deep moat chiseled out of solid rock, the fort was besieged 16 times in historical warfare and sustained long resistance owing to its self-contained subterranean water reservoirs and granaries.',
    detailedDescription: 'Inside lie 2nd-century CE rock-cut Buddhist monasteries featuring carved pillars with Chaitya windows, the massive Adi Kadi Vav stepwell excavated directly into native rock strata, and the circular Navghan Kuvo well descending 52 meters via a helical staircase. Visitors can also view historic bronze cannons Nilam and Manek cast in Diu in 1531.',
    category: 'Heritage Sites',
    categorySlug: 'heritage-sites',
    region: 'Saurashtra',
    location: { district: 'Junagadh', state: 'Gujarat', latitude: 21.5204, longitude: 70.4705 },
    historyOrGeography: 'Founded around 319 BCE by Chandragupta Maurya and continually expanded through Gupta, Maitraka, and Chudasama dynasties.',
    bestTimeToVisit: 'October to March (Cool weather for climbing)',
    mainAttractions: [
      'Adi Kadi Vav and Navghan Kuvo subterranean rock-cut stepwells',
      '2nd-century CE multi-tiered Buddhist caves and prayer chambers',
      'Colossal bronze siege cannons Nilam and Manek',
      'Panoramic 360-degree vistas of sacred Mount Girnar'
    ],
    suggestedActivities: [
      'Descending the rock-hewn steps of Adi Kadi Vav',
      'Exploring ancient Buddhist meditation chambers',
      'Walking along restored fortress battlements at sunset',
      'Visiting the nearby Gothic-Indo-Islamic Mahabat Maqbara'
    ],
    nearbyDestinations: ['Mount Girnar & Ropeway', 'Mahabat Maqbara', 'Sakkarbaug Zoo', 'Gir National Park'],
    images: getDbImages('uparkot-fort'),
    featured: false,
    rating: 4.7,
    entryFee: '₹50 (Indians) / ₹300 (Foreign Tourists)',
    timings: '7:00 AM - 6:30 PM (Daily)'
  },
  {
    name: 'Lakhota Palace & Museum',
    slug: 'lakhota-palace',
    tagline: 'Island Fortress of Jamnagar Surrounded by the Waters of Lakhota Lake',
    shortDescription: 'Circular island fortress built by royal Jam Sahebs in the center of Lakhota Lake, housing medieval armor and archaeological artifacts.',
    description: 'Lakhota Palace is an enchanting semi-circular island fortress perched serenely in the center of Lakhota Lake in Jamnagar. Built during the 19th century as a famine relief project, the palace was fortified with ramparts, gun ports, guard rooms, and a stone-arched causeway connecting it to the city banks.',
    detailedDescription: 'The palace houses an archaeological museum featuring 9th to 18th-century stone sculptures, an arsenal of medieval weaponry including Rajput swords and muskets, historic frescoes detailing battles fought by the Jadeja rulers, and pottery discovered from medieval Saurashtra settlements.',
    category: 'Heritage Sites',
    categorySlug: 'heritage-sites',
    region: 'Saurashtra',
    location: { district: 'Jamnagar', state: 'Gujarat', latitude: 22.4707, longitude: 70.0706 },
    historyOrGeography: 'Constructed between 1839 and 1845 by Jam Ranmalji II of Nawanagar state in the heart of Jamnagar city.',
    bestTimeToVisit: 'October to March (Migratory birds on the lake)',
    mainAttractions: [
      'Island palace architecture reflected in calm lake waters',
      'Medieval weaponry collection and warrior armor suites',
      '9th-century Hindu sculptures excavated from Saurashtra',
      'Pelicans, gulls, and waterbirds wintering around the island'
    ],
    suggestedActivities: [
      'Strolling along the illuminated lake promenade in the evening',
      'Exploring weaponry and royal portrait galleries in the palace museum',
      'Boating on Lakhota Lake around the fortress walls',
      'Visiting the nearby continuous-chanting Bala Hanuman Temple'
    ],
    nearbyDestinations: ['Khijadiya Bird Sanctuary', 'Marine National Park', 'Bala Hanuman Temple', 'Dwarka'],
    images: getDbImages('lakhota-palace'),
    featured: false,
    rating: 4.6,
    entryFee: '₹20 (Palace Museum) / Free (Lake Promenade)',
    timings: '10:30 AM - 2:00 PM, 3:30 PM - 6:00 PM (Closed Wednesdays)'
  },
  {
    name: 'Vijay Vilas Palace',
    slug: 'vijay-vilas-palace',
    tagline: 'Royal Seaside Red Sandstone Palace of the Maharaos of Kutch',
    shortDescription: 'Imperial Rajput summer retreat along Mandvi Beach set amidst manicured orchards with stone jali balconies and Arabian Sea views.',
    description: 'Vijay Vilas Palace is a magnificent summer palace built in red sandstone along the coastal dunes of Mandvi. Blending Rajput, Rajasthani, and European architectural elements, it features central chhatris, carved marble pillars, stained glass windows, and an expansive sea-facing terrace with panoramic views of the private coastline.',
    detailedDescription: 'The palace served as the royal summer retreat for the Jadeja rulers of Kutch. It remains partly inhabited by the royal family, while the main chambers showcase royal photographs, hunting trophies, vintage furniture, and classic Rajput arms. Its cinematic grandeur has made it a favorite location for celebrated Indian cinema.',
    category: 'Heritage Sites',
    categorySlug: 'heritage-sites',
    region: 'Kutch',
    location: { district: 'Kutch', state: 'Gujarat', latitude: 22.8224, longitude: 69.3142 },
    historyOrGeography: 'Built in 1929 by Maharao Vijayraj Ji of Kutch, engineered by the master mistris of Kutch along the coastal sands of Mandvi.',
    bestTimeToVisit: 'October to March (Gentle sea breeze and golden sunsets)',
    mainAttractions: [
      'Red sandstone cupolas, jaalis, and Rajput domed jharokhas',
      'Royal terrace with direct Arabian Sea coastal horizons',
      'Private beach sanctuary and landscaped garden orchards',
      'Historical film shooting sets and museum suite'
    ],
    suggestedActivities: [
      'Climbing to the palace roof terrace for sea views',
      'Photographing Rajput red sandstone craftsmanship',
      'Relaxing on the private royal beach sands',
      'Exploring Mandvi wooden dhow-building yards nearby'
    ],
    nearbyDestinations: ['Mandvi Beach', 'Rukmavati River Shipbuilding Yards', 'Bhuj Heritage Town', 'White Rann'],
    images: getDbImages('vijay-vilas-palace'),
    featured: false,
    rating: 4.8,
    entryFee: '₹70 per person (Camera fee: ₹50)',
    timings: '9:00 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Prag Mahal & Aina Mahal',
    slug: 'prag-mahal-aina-mahal',
    tagline: 'Italian Gothic Royal Palace and Venetian Glass Hall of Mirrors in Bhuj',
    shortDescription: 'Historic palace quarter in Bhuj comprising an Italian Gothic clock tower palace and the 18th-century Venetian mirrored court.',
    description: 'The royal palace complex in Bhuj presents an extraordinary dual heritage. Prag Mahal, built in grand Italian Gothic style from red sandstone and Italian marble, features Corinthian pillars, Gothic arches, and a 45-meter clock tower. Adjacent stands Aina Mahal (Hall of Mirrors), an 18th-century jewel adorned with Venetian glass chandeliers, mirror-embedded walls, and fountains.',
    detailedDescription: 'Aina Mahal was created by master craftsman Ram Singh Malam, who trained for 18 years in the Netherlands and Austria before returning to serve Maharao Lakhpatji. The palace showcases royal silver thrones, gold-embroidered textiles, ivory doorways, and European pendulum clocks reflecting Kutch\'s historic maritime cosmopolitan connections.',
    category: 'Heritage Sites',
    categorySlug: 'heritage-sites',
    region: 'Kutch',
    location: { district: 'Kutch', state: 'Gujarat', latitude: 23.255, longitude: 69.667 },
    historyOrGeography: 'Aina Mahal built in 1752 by Rao Lakhpatji; Prag Mahal commissioned in 1865 by Rao Pragmalji II, designed by Colonel Henry Saint Clair Wilkins.',
    bestTimeToVisit: 'October to March (Comfortable desert temperatures)',
    mainAttractions: [
      '45-meter high Italian Gothic clock tower with panoramic Bhuj vistas',
      'Aina Mahal Hall of Mirrors with Venetian glass and fountains',
      'Royal Durbar Hall with Corinthian columns and vintage chandeliers',
      'Priceless royal Kutchi jewelry and weaponry exhibits'
    ],
    suggestedActivities: [
      'Ascending the clock tower for panoramic views of Bhuj and Bhujia Fort',
      'Studying 18th-century Venetian mirror craftsmanship in Aina Mahal',
      'Walking through the royal courtyards and Darbar Hall',
      'Exploring nearby Hamirsar Lake and Kutch Museum'
    ],
    nearbyDestinations: ['Kutch Museum', 'Hamirsar Lake', 'Bhujia Hill & Fort', 'White Rann of Kutch'],
    images: getDbImages('prag-mahal-aina-mahal'),
    featured: false,
    rating: 4.7,
    entryFee: '₹30 (Prag Mahal) / ₹20 (Aina Mahal)',
    timings: '9:00 AM - 12:00 PM, 3:00 PM - 6:00 PM (Closed Thursdays)'
  }
];
