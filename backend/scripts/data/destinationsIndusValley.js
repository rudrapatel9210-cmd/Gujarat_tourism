const { getDbImages } = require('./destinationImagesMap');

module.exports = [
  {
    name: 'Dholavira: A Harappan City',
    slug: 'dholavira-harappan-city',
    tagline: 'UNESCO World Heritage 4,500-Year-Old Harappan Metropolis on Khadir Bet',
    shortDescription: 'Spectacular UNESCO World Heritage Bronze Age metropolis featuring sophisticated stone-cut water reservoirs and the world\'s oldest signboard.',
    description: 'Dholavira, designated as a UNESCO World Heritage Site in 2021, is one of the five largest and most prominent archaeological metropolises of the ancient Indus Valley Civilization. Situated on Khadir Bet island in the Great Rann of Kutch, Dholavira was inhabited continuously for over 1,500 years between 3000 BCE and 1500 BCE, showcasing urban planning, stone masonry, and civil engineering unequaled in the Bronze Age world.',
    detailedDescription: 'Unlike other Harappan cities built primarily of mud-brick, Dholavira was constructed entirely with dressed stone. The city layout is divided into three distinct fortified sectors: the Citadel (Castle and Bailey), the Middle Town, and the Lower Town. Its engineering marvel is a sophisticated water management system of 16 massive rock-cut reservoirs connected by stone feeder channels that harvested every drop of rainwater from the ephemeral Manhar and Mansar streams. Archaeologists also discovered the famous ten-character Harappan signboard in the northern gateway.',
    category: 'Indus Valley Civilization',
    categorySlug: 'indus-valley-civilization',
    region: 'Kutch',
    location: { district: 'Kutch', state: 'Gujarat', latitude: 23.8864, longitude: 70.2131 },
    historyOrGeography: 'Discovered in 1968 by J.P. Joshi and systematically excavated between 1990 and 2005 by Dr. R.S. Bisht of the ASI. Inscribed as a UNESCO World Heritage Site in July 2021.',
    bestTimeToVisit: 'October to March (Comfortable winter desert weather; scenic drive across the white salt flats)',
    mainAttractions: [
      'Colossal rock-cut rainwater storage reservoirs engineered with stone stairways',
      'The majestic Citadel, Bailey, and polished stone pillars of the ceremonial grounds',
      'Site of the legendary ten-character Harappan inscription signboard',
      'On-site ASI Archaeological Museum exhibiting seals, terracotta toys, and beads'
    ],
    suggestedActivities: [
      'Walking through the ancient stone streets of Middle and Lower Towns',
      'Marveling at the 4,500-year-old subterranean water harvesting aqueducts',
      'Driving across the breathtaking \'Road to Heaven\' through the white Rann of Kutch',
      'Studying seals inscribed with Harappan script and unicorn motifs at the museum'
    ],
    nearbyDestinations: ['Kutch Desert Wildlife Sanctuary', 'Kalo Dungar', 'White Rann Dhordo', 'Bhuj'],
    images: getDbImages('dholavira-harappan-city'),
    featured: true,
    rating: 4.9,
    entryFee: '₹40 (Indians) / ₹600 (Foreigners)',
    timings: '8:00 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Lothal',
    slug: 'lothal-harappan-port',
    tagline: 'The World\'s Oldest Known Tidal Dockyard and Harappan Bead Factory',
    shortDescription: 'Pioneering Bronze Age port city (2400-1900 BCE) featuring a massive burnt-brick tidal dockyard, micro-bead workshops, and underground drainage.',
    description: 'Lothal, located in the Bhal region of Ahmedabad district, is one of the most thoroughly excavated and celebrated port cities of the Indus Valley Civilization. Flourishing from 2400 BCE to 1900 BCE, Lothal was an international maritime trading hub connecting the Harappan civilization with Mesopotamia, Bahrain, and Ancient Egypt.',
    detailedDescription: 'The crown jewel of Lothal is its colossal tidal dockyard—measuring 217 meters long by 36 meters wide—constructed with kiln-fired bricks and engineered with a sluice gate mechanism to maintain water levels during ebb tides. Excavations by Dr. S.R. Rao revealed an industrial bead manufacturing factory producing micro-beads of carnelian, jasper, and steatite, alongside sophisticated underground covered drainage networks and terracotta joint burials.',
    category: 'Indus Valley Civilization',
    categorySlug: 'indus-valley-civilization',
    region: 'Central Gujarat',
    location: { district: 'Ahmedabad', state: 'Gujarat', latitude: 22.5219, longitude: 72.2483 },
    historyOrGeography: 'Discovered in 1954 and excavated between 1955 and 1960 by Dr. S.R. Rao of the ASI. Located near the Gulf of Khambhat on the ancient Sabarmati river basin.',
    bestTimeToVisit: 'October to March (Pleasant winter climate; clear open-sky excavation paths)',
    mainAttractions: [
      'The monumental burnt-brick tidal dockyard with inlet channels and spillway locks',
      'The Acropolis and Lower Town featuring advanced underground brick drainage',
      'The industrial bead factory with kilns and thousands of carnelian micro-beads',
      'ASI Archaeological Museum housing seals, weights, copper tools, and terracotta models'
    ],
    suggestedActivities: [
      'Walking along the walls of the world\'s oldest engineered maritime dock basin',
      'Inspecting the precision of Harappan grid planning and covered drainage gutters',
      'Examining authentic Persian Gulf seals and weights in the ASI museum',
      'Day trip combining Lothal with Nal Sarovar Bird Sanctuary'
    ],
    nearbyDestinations: ['Nal Sarovar Bird Sanctuary', 'Historic Ahmedabad', 'Velavadar National Park', 'Palitana'],
    images: getDbImages('lothal-harappan-port'),
    featured: true,
    rating: 4.8,
    entryFee: '₹25 (Indians) / ₹300 (Foreigners)',
    timings: '10:00 AM - 5:00 PM (Museum closed on Fridays; site open daily)'
  },
  {
    name: 'Rangpur',
    slug: 'rangpur-harappan-site',
    tagline: 'First Harappan Site Excavated in Post-Independence India',
    shortDescription: 'Pivotal archaeological site on the Bhadar River revealing the complete evolutionary transition from Mature to Late Harappan culture.',
    description: 'Rangpur, situated along the Bhadar River in Limbdi taluka of Surendranagar district, is a seminal site in Indian archaeological history. First excavated by M.S. Vats in 1934 and subsequently explored in detail by the Archaeological Survey of India under S.R. Rao between 1953 and 1956, Rangpur provided the groundbreaking archaeological evidence that proved Harappan civilization continued to evolve southward into Gujarat even after the decline of Mohenjo-daro.',
    detailedDescription: 'The excavations established a three-phase cultural sequence (Periods I, II, and III) spanning from 2000 BCE to 800 BCE. The finds revealed red polished pottery with black painting, microliths, terracotta animal figurines, copper axes, and shell bangles, illustrating how Harappan craft traditions adapted to local environmental changes.',
    category: 'Indus Valley Civilization',
    categorySlug: 'indus-valley-civilization',
    region: 'Saurashtra',
    location: { district: 'Surendranagar', state: 'Gujarat', latitude: 22.4333, longitude: 71.9167 },
    historyOrGeography: 'Located on the Sukhbhadar River. Excavations proved the existence of the Late Harappan Lustrous Red Ware culture in Saurashtra.',
    bestTimeToVisit: 'October to February (Moderate winter climate)',
    mainAttractions: [
      'Archaeological mounds illustrating the transition to Late Harappan culture',
      'Distinctive Lustrous Red Ware pottery shards and kiln sites',
      'Terracotta animal figurines and bronze working artifacts',
      'The quiet historical banks of the Sukhbhadar River'
    ],
    suggestedActivities: [
      'Exploring archaeological mounds with historical site documentation',
      'Studying ceramic typology that bridged the Bronze Age and Iron Age in Gujarat',
      'Photographing rural Saurashtra landscapes surrounding the mounds',
      'Visiting nearby Limbdi and Lothal historical sites'
    ],
    nearbyDestinations: ['Lothal', 'Nal Sarovar Bird Sanctuary', 'Wadhwan Historic City', 'Velavadar'],
    images: getDbImages('rangpur-harappan-site'),
    featured: false,
    rating: 4.4,
    entryFee: 'Free entry',
    timings: 'Sunrise to Sunset (Daily)'
  },
  {
    name: 'Surkotada',
    slug: 'surkotada-harappan-citadel',
    tagline: 'Fortified Harappan Citadel with Ancient Equine Discoveries',
    shortDescription: 'Compact fortified Harappan settlement in Rapar taluka of Kutch featuring massive stone-and-mud fortification walls and pot burials.',
    description: 'Surkotada is a key fortified Harappan settlement located in the Rapar taluka of eastern Kutch. Excavated by Dr. J.P. Joshi of the Archaeological Survey of India between 1970 and 1972, Surkotada is celebrated in global archaeological debates for yielding bones identified by several scholars as belonging to the domesticated horse (Equus caballus) dating back to 2100 BCE.',
    detailedDescription: 'The settlement, spanning 3.5 acres, consists of a fortified Citadel and a residential Annex separated by a thick stone rampart. Built with rubble stone and mud-brick fortifications up to 7 meters thick, the site was guarded by fortified gateways, bastions, and stone-paved ramps. Excavations also revealed four unique pot burials with megalithic capstones.',
    category: 'Indus Valley Civilization',
    categorySlug: 'indus-valley-civilization',
    region: 'Kutch',
    location: { district: 'Kutch', state: 'Gujarat', latitude: 23.6267, longitude: 70.8358 },
    historyOrGeography: 'Occupied between 2300 BCE and 1700 BCE. Located along the ancient overland trade route connecting Sindh, Kutch, and mainland Saurashtra.',
    bestTimeToVisit: 'November to February (Cool desert weather)',
    mainAttractions: [
      'Massive stone-and-mud fortification ramparts with bastions',
      'The unique dual-citadel plan with interconnecting fortified gates',
      'Megalithic-style pot burial sites with stone slabs',
      'Archaeological remains of terracotta cart frames, copper chisels, and chert blades'
    ],
    suggestedActivities: [
      'Inspecting the cyclopean rubble-stone masonry of Harappan ramparts',
      'Tracing the ancient trade highway through eastern Kutch into mainland Gujarat',
      'Studying the archaeological history of the horse bone debates in Indian prehistory',
      'Combining the trip with a visit to Dholavira'
    ],
    nearbyDestinations: ['Dholavira', 'Wild Ass Sanctuary', 'Bhuj', 'Kutch Desert Wildlife Sanctuary'],
    images: getDbImages('surkotada-harappan-citadel'),
    featured: false,
    rating: 4.5,
    entryFee: 'Free entry',
    timings: 'Sunrise to Sunset (Daily)'
  },
  {
    name: 'Desalpar (Gunthli)',
    slug: 'desalpar-harappan-settlement',
    tagline: 'Massive Stone-Fortified Harappan Outpost on the Badi River',
    shortDescription: 'Heavily fortified Harappan outpost in Nakhatrana taluka of western Kutch featuring massive stone walls, terracotta seals, and copper vessels.',
    description: 'Desalpar (also known as Gunthli) is a prominent Harappan settlement situated on the banks of the Badi River in Nakhatrana taluka of western Kutch. Excavated in 1964 by the Archaeological Survey of India under K.V. Soundara Rajan, the site revealed an exceptionally fortified military and commercial outpost designed to guard the maritime and overland approach into the Kutch interior.',
    detailedDescription: 'The settlement is encircled by a massive fortification wall built of dressed stone blocks measuring 4 meters wide and over 2.5 meters high, reinforced with salients and corner bastions. Excavators uncovered houses built of stone and mud-brick lining paved alleyways, square steatite seals with unicorn motifs and Indus script, copper knives, and carnelian beads.',
    category: 'Indus Valley Civilization',
    categorySlug: 'indus-valley-civilization',
    region: 'Kutch',
    location: { district: 'Kutch', state: 'Gujarat', latitude: 23.4667, longitude: 69.1667 },
    historyOrGeography: 'Flourished during the Mature Harappan phase (~2400-1900 BCE). Situated on the Badi stream in western Kutch.',
    bestTimeToVisit: 'October to February (Pleasant winter climate)',
    mainAttractions: [
      'Massive dressed-stone defensive perimeter wall with corner bastions',
      'Interior residential rooms constructed with mud-brick and stone masonry',
      'Steatite and terracotta Indus seals with script and script glyphs',
      'The scenic natural setting alongside the Badi River bed'
    ],
    suggestedActivities: [
      'Examining the defensive military engineering of Harappan border posts',
      'Landscape photography of rugged western Kutch scrub and geology',
      'Tracing ancient river channels that supported Bronze Age trade',
      'Visiting nearby Bhuj and Nakhatrana craft villages'
    ],
    nearbyDestinations: ['Bhuj Historic Town', 'Mandvi Beach', 'Lakhpat Fort', 'Dholavira'],
    images: getDbImages('desalpar-harappan-settlement'),
    featured: false,
    rating: 4.4,
    entryFee: 'Free entry',
    timings: 'Sunrise to Sunset (Daily)'
  },
  {
    name: 'Shikarpur (Valamiyo Timbo)',
    slug: 'shikarpur-harappan-workshop',
    tagline: 'Major Harappan Industrial Bead Workshop and Meat Processing Center',
    shortDescription: 'Industrial Harappan settlement near the Gulf of Kutch famous for massive semi-precious stone bead workshops, steatite seals, and marine trade.',
    description: 'Shikarpur (locally known as Valamiyo Timbo) is an extensively excavated Harappan archaeological mound covering 3.4 hectares in Bhachau taluka of Kutch district. Excavated jointly by the Gujarat State Department of Archaeology and MS University of Baroda, Shikarpur emerged as a crucial industrial manufacturing satellite for larger cities like Dholavira and Lothal.',
    detailedDescription: 'The excavations yielded over 15,000 finished and unfinished beads made of carnelian, agate, jasper, lapis lazuli, and steatite, alongside specialized copper drills and micro-kilns. Remarkably preserved faunal remains revealed that Shikarpur also operated as an intensive regional processing and distribution center for livestock meat and marine fish for the Great Rann hinterlands.',
    category: 'Indus Valley Civilization',
    categorySlug: 'indus-valley-civilization',
    region: 'Kutch',
    location: { district: 'Kutch', state: 'Gujarat', latitude: 23.2389, longitude: 70.6861 },
    historyOrGeography: 'Occupied between 2600 BCE and 1900 BCE. Situated 4.5 km from the Gulf of Kutch coastline in eastern Kutch.',
    bestTimeToVisit: 'November to February (Cool desert winter days)',
    mainAttractions: [
      'Archaeological mounds of the Valamiyo Timbo industrial site',
      'Evidence of carnelian and chalcedony bead polishing workshops',
      'Classic Harappan painted black-on-red ceramics and perforated jars',
      'Steatite stamp seals with iconic Harappan bull and unicorn emblems'
    ],
    suggestedActivities: [
      'Understanding the specialized lapidary craftsmanship of the Bronze Age',
      'Walking across the stratified archaeological levels of the mound',
      'Exploring the maritime connection between eastern Kutch and the Gulf of Cambay',
      'Visiting nearby Bhachau and Gandhidham markets'
    ],
    nearbyDestinations: ['Surkotada', 'Dholavira', 'Kandla Port', 'Wild Ass Sanctuary'],
    images: getDbImages('shikarpur-harappan-workshop'),
    featured: false,
    rating: 4.4,
    entryFee: 'Free entry',
    timings: 'Sunrise to Sunset (Daily)'
  },
  {
    name: 'Rojdi',
    slug: 'rojdi-harappan-settlement',
    tagline: 'Saurashtra\'s Flourishing Harappan Agricultural Center on the Bhadar',
    shortDescription: 'Chronologically continuous Harappan settlement on the Bhadar River in Rajkot district, occupied across three cultural epochs from 2500-1700 BCE.',
    description: 'Rojdi is a significant Harappan archaeological site located along the Bhadar River in Gondal taluka of Rajkot district. Jointly excavated by the Gujarat State Department of Archaeology and the University of Pennsylvania Museum under Dr. Gregory Possehl, Rojdi provided vital evidence of a prosperous, long-lived regional Harappan agricultural center that flourished for nearly 800 continuous years.',
    detailedDescription: 'The site features substantial stone foundations, circular and rectangular domestic houses, and a surrounding stone fortification perimeter wall. Archaeologists recovered copper axes, fishhooks, chert blades, steatite ornaments, and abundant charred grains of pearl millet (bajra) and finger millet, proving that ancient Gujarat played a pioneering role in adopting summer-crop dry agriculture in the Indian subcontinent.',
    category: 'Indus Valley Civilization',
    categorySlug: 'indus-valley-civilization',
    region: 'Saurashtra',
    location: { district: 'Rajkot', state: 'Gujarat', latitude: 21.8667, longitude: 70.9167 },
    historyOrGeography: 'Inhabited from 2500 BCE to 1700 BCE. Key site establishing the Rojdi Phase (Late Saurashtra Harappan) in South Asian archaeology.',
    bestTimeToVisit: 'October to February (Pleasant winter sunshine)',
    mainAttractions: [
      'Stone architectural foundations of Harappan circular and rectangular houses',
      'The monumental perimeter circumvallation defensive stone wall',
      'Botanical evidence of India\'s earliest summer millet agricultural farming',
      'Fine copper tools, fishhooks, and inscribed sherds discovered at the site'
    ],
    suggestedActivities: [
      'Studying the agricultural innovations of the Saurashtra Harappan civilization',
      'Walking the ancient perimeter ramparts overlooking the Bhadar river basin',
      'Visiting the nearby royal heritage town of Gondal with its Naulakha Palace',
      'Exploring Saurashtra rural traditions and craft heritage'
    ],
    nearbyDestinations: ['Gondal Naulakha Palace', 'Watson Museum Rajkot', 'Junagadh Uparkot', 'Somnath Temple'],
    images: getDbImages('rojdi-harappan-settlement'),
    featured: false,
    rating: 4.5,
    entryFee: 'Free entry',
    timings: 'Sunrise to Sunset (Daily)'
  },
  {
    name: 'Bhagatrav',
    slug: 'bhagatrav-harappan-outpost',
    tagline: 'The Southernmost Frontier Trading Post of the Indus Civilization',
    shortDescription: 'Harappan maritime trading post on the Kim River estuary in Bharuch district, marking the southern geographic boundary of the civilization.',
    description: 'Bhagatrav is an ancient Harappan trading port and settlement situated on the estuary of the Kim River near the village of Jetpur in Hansot taluka, Bharuch district. Excavated by Dr. S.R. Rao of the Archaeological Survey of India in the early 1960s, Bhagatrav holds immense geographic significance as one of the southernmost recognized settlements of the entire Indus Valley Civilization.',
    detailedDescription: 'The site lies close to the rich agate and carnelian mines of Rajpipla, confirming that the Harappans established this coastal outpost specifically to procure raw semi-precious stones, timber, and forest resources from the Narmada-Tapi basins for export to Gulf markets. Excavations yielded typical Harappan red pottery, perforated jars, copper celts, and carnelian bead blanks.',
    category: 'Indus Valley Civilization',
    categorySlug: 'indus-valley-civilization',
    region: 'Central Gujarat',
    location: { district: 'Bharuch', state: 'Gujarat', latitude: 21.4833, longitude: 72.8333 },
    historyOrGeography: 'Occupied around 2300-1800 BCE. Represents the southern trading boundary of the Harappan world in the Gulf of Khambhat.',
    bestTimeToVisit: 'October to February (Moderate weather along the coastal estuary)',
    mainAttractions: [
      'Archaeological mounds of the southern frontier of the Harappan world',
      'The Kim River estuary setting that served as a Bronze Age natural anchorage',
      'Evidence of ancient carnelian and agate stone procurement trade networks',
      'Historical connection to the agate-bead crafting traditions of nearby Cambay and Bharuch'
    ],
    suggestedActivities: [
      'Exploring the geographic frontiers of the ancient Indus maritime network',
      'Visiting the traditional agate-bead polishers in nearby Bharuch and Khambhat',
      'Photography along the calm coastal estuary of the Kim River',
      'Visiting the Kabirvad Banyan sanctuary and Golden Bridge in Bharuch'
    ],
    nearbyDestinations: ['Kabirvad Island', 'Golden Bridge Bharuch', 'Dumas Beach Surat', 'Statue of Unity'],
    images: getDbImages('bhagatrav-harappan-outpost'),
    featured: false,
    rating: 4.3,
    entryFee: 'Free entry',
    timings: 'Sunrise to Sunset (Daily)'
  }
];
