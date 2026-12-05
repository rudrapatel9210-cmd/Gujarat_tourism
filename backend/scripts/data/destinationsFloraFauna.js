const { getDbImages } = require('./destinationImagesMap');

module.exports = [
  {
    name: 'Gir National Park',
    slug: 'gir-national-park',
    tagline: 'The Exclusive Global Refuge of the Majestic Asiatic Lion',
    shortDescription: 'World-renowned dry deciduous forest sanctuary spanning over 1,400 sq km, providing the only wild habitat for Asiatic lions.',
    description: 'Gir National Park is one of Asia\'s most critical conservation success stories. Dominated by rugged teak forest, acacia savannahs, and perennial streams like the Hiran and Shetrunji, Gir is the sole remaining natural sanctuary where Asiatic lions (Panthera leo persica) roam free alongside thriving populations of Indian leopards, spotted deer, and marsh crocodiles.',
    detailedDescription: 'Saved from the verge of extinction by the royal intervention of the Nawab of Junagadh in the early 20th century, Gir now hosts over 670 wild lions. The forest ecosystem features seven perennial rivers, undulating terrain, and dense dry deciduous vegetation. Safari tracks allow visitors to witness natural lion pride behaviors, hyenas, sambar deer, chousingha (four-horned antelope), and more than 300 bird species including the crested serpent eagle.',
    category: 'Flora & Fauna',
    categorySlug: 'flora-fauna',
    region: 'Saurashtra',
    location: { district: 'Gir Somnath', state: 'Gujarat', latitude: 21.1241, longitude: 70.8242 },
    historyOrGeography: 'Established as a sanctuary in 1965 and upgraded to national park in 1975. Historically protected by the Nawabs of Junagadh after lion numbers dropped below 20 in 1900.',
    bestTimeToVisit: 'December to March (Park closed during monsoon from June 16 to October 15)',
    mainAttractions: [
      'Open jeep safaris tracking Asiatic Lion prides and leopards',
      'Kamleshwar Dam reservoir housing large marsh crocodile colonies',
      'Devalia Safari Park (Gir Interpretation Zone)',
      'Traditional Maldhari pastoral settlements (nesses)'
    ],
    suggestedActivities: [
      'Early morning wildlife safari through teak woodlands',
      'Birdwatching along Kamleshwar Dam reservoir',
      'Visiting the Gir Interpretation Zone at Devalia',
      'Exploring indigenous Maldhari dairy culture'
    ],
    nearbyDestinations: ['Somnath Temple', 'Junagadh Uparkot', 'Diu Island', 'Madhavpur Beach'],
    images: getDbImages('gir-national-park'),
    featured: true,
    rating: 4.9,
    entryFee: 'Safari permits from ₹800 (Indian) / ₹5600 (Foreigner) + vehicle/guide charges',
    timings: 'Safaris: 6:00 AM - 9:00 AM, 9:00 AM - 12:00 PM, 3:00 PM - 6:00 PM'
  },
  {
    name: 'Blackbuck National Park, Velavadar',
    slug: 'velavadar-blackbuck-national-park',
    tagline: 'Vast Grassland Wilderness of Antelopes, Wolves, and Harrier Roosts',
    shortDescription: 'Premier open grassland ecosystem famous for thousands of leaping blackbucks, Indian wolves, and the world\'s largest harrier roost.',
    description: 'Situated in the Bhal region of Saurashtra, Velavadar National Park is a unique open savannah grassland ecosystem. Covering approximately 34 square kilometers between two Gulf of Cambay rivers, the sanctuary is renowned for the graceful, spiral-horned blackbuck antelope, striped hyenas, and endangered Indian grey wolves.',
    detailedDescription: 'Formerly the private hunting reserve of the Maharaja of Bhavnagar, Velavadar transitioned into a protected grassland paradise in 1976. In winter, Velavadar transforms into the largest winter roost in the world for montagu\'s, marsh, and pallid harrier raptors. The dramatic leaping display of male blackbucks against the golden prairie grasslands provides an extraordinary natural spectacle.',
    category: 'Flora & Fauna',
    categorySlug: 'flora-fauna',
    region: 'Saurashtra',
    location: { district: 'Bhavnagar', state: 'Gujarat', latitude: 21.9619, longitude: 72.0294 },
    historyOrGeography: 'Notified in 1976 on the ancient alluvial Bhal coastal flatlands. The soil is saline clay with semi-arid Dichanthium and Sporobolus grassland species.',
    bestTimeToVisit: 'November to February (Pleasant climate, maximum bird roosting activity)',
    mainAttractions: [
      'Huge herds of graceful blackbucks leaping across open savannahs',
      'Indian Wolf pack sightings and striped hyenas',
      'The world\'s largest winter roost of migratory harriers',
      'Lesser florican breeding habitats during late monsoon'
    ],
    suggestedActivities: [
      'Game drive photography of running blackbuck herds',
      'Sunset raptor watching at the communal harrier roosting sites',
      'Grassland biodiversity nature walks with local guides',
      'Day trip to Bhavnagar heritage palaces'
    ],
    nearbyDestinations: ['Palitana Shatrunjaya', 'Bhavnagar Takhteshwar', 'Lothal', 'Alang'],
    images: getDbImages('velavadar-blackbuck-national-park'),
    featured: true,
    rating: 4.8,
    entryFee: 'Permit approx ₹500 per vehicle + forest guide charges',
    timings: '6:30 AM - 12:30 PM, 3:30 PM - 6:30 PM'
  },
  {
    name: 'Marine National Park, Gulf of Kutch',
    slug: 'marine-national-park-jamnagar',
    tagline: 'India\'s First Intertidal Marine Park with Coral Reefs and Mangroves',
    shortDescription: 'Enchanting coastal marine reserve encompassing 42 islands, live coral reefs, pufferfish, and octopus visible during low tide walks.',
    description: 'Spanning the southern shoreline of the Gulf of Kutch, India\'s first Marine National Park covers 162 square kilometers of marine biodiversity. At Pirotan Island and Narara Reef, the receding tide exposes miles of shallow reef platforms where visitors can walk through crystal-clear tide pools to see corals, sea anemones, sponges, and marine life.',
    detailedDescription: 'The park includes mangroves, mudflats, sand beaches, and coral reefs harboring 52 coral species, 7 species of mangroves, octopuses, pufferfish, starfish, sea turtles, and occasional Indo-Pacific humpback dolphins. Walking with naturalists on the exposed intertidal flats at Narara provides an immersive marine biology experience without scuba diving.',
    category: 'Flora & Fauna',
    categorySlug: 'flora-fauna',
    region: 'Saurashtra',
    location: { district: 'Jamnagar', state: 'Gujarat', latitude: 22.4707, longitude: 70.0577 },
    historyOrGeography: 'Declared India\'s first Marine Sanctuary in 1980 and elevated to Marine National Park in 1982. The Gulf of Kutch experiences extreme tidal variations exceeding 4 meters.',
    bestTimeToVisit: 'October to March (Requires tide table planning to match low tide)',
    mainAttractions: [
      'Narara Reef intertidal coral walk during low tide',
      'Pirotan Island mangrove exploration and lighthouses',
      'Observing live corals, sea cucumbers, octopuses, and pufferfish',
      'Flocks of flamingos, crab plovers, and painted storks along mudflats'
    ],
    suggestedActivities: [
      'Low-tide marine walk with forest department naturalists',
      'Birdwatching rare shorebirds like the crab plover',
      'Boat excursion to offshore coral islands',
      'Visiting the historic Jamnagar Lakhota Fort'
    ],
    nearbyDestinations: ['Khijadiya Bird Sanctuary', 'Dwarka', 'Lakhota Palace', 'Shivrajpur Beach'],
    images: getDbImages('marine-national-park-jamnagar'),
    featured: false,
    rating: 4.7,
    entryFee: '₹100 (Indians) / ₹650 (Foreigners) + guide fee',
    timings: 'Low tide hours (Timings change daily with lunar tide tables)'
  },
  {
    name: 'Vansda National Park',
    slug: 'vansda-national-park',
    tagline: 'Lush Sahyadri Rain Canopy of Southern Gujarat',
    shortDescription: 'Protected moist deciduous jungle of the Western Ghats teeming with tall bamboo groves, leopards, and over 400 flora species.',
    description: 'Nestled in the lush hills of Navsari and Dang districts, Vansda National Park preserves a protected tract of dense southern moist deciduous and tropical dry deciduous forest. Once the hunting grounds of the Maharaja of Vansda, not a single tree has been felled here since 1952, allowing a canopy so dense that sunlight barely touches the forest floor.',
    detailedDescription: 'Fed by the Ambika River, Vansda harbors leopards, pangolins, rusty-spotted cats, giant flying squirrels, pythons, and four-horned antelopes. Over 155 bird species and 121 butterfly species thrive under the dense canopy of teak, sadad, bamboo, and wild orchids, creating a serene botanical sanctuary in South Gujarat.',
    category: 'Flora & Fauna',
    categorySlug: 'flora-fauna',
    region: 'South Gujarat',
    location: { district: 'Navsari', state: 'Gujarat', latitude: 20.7628, longitude: 73.4772 },
    historyOrGeography: 'Declared a national park in 1979 across 24 square kilometers. It represents the northwesternmost terminal range of the Western Ghats / Sahyadri bio-geographic zone.',
    bestTimeToVisit: 'October to March (Post-monsoon greenery and vibrant streams)',
    mainAttractions: [
      'Kilad nature campsite and canopy trekking trails',
      'Towering bamboo brakes and centuries-old teak trees',
      'Ambika River riparian corridor and waterfalls',
      'Giant flying squirrel nocturnal sightings'
    ],
    suggestedActivities: [
      'Guided nature trek through the dense forest canopy',
      'Birding for Malabar trogon, Asian paradise flycatcher, and hornbills',
      'Butterfly identification walks in seasonal flowering glades',
      'Camping at Kilad Eco-tourism campsite'
    ],
    nearbyDestinations: ['Saputara Hill Station', 'Gira Waterfalls', 'Unai Hot Springs', 'Waghai Botanical Garden'],
    images: getDbImages('vansda-national-park'),
    featured: false,
    rating: 4.6,
    entryFee: '₹40 per person; ₹400 per vehicle permit',
    timings: '8:00 AM - 6:00 PM (Closed during heavy monsoon)'
  },
  {
    name: 'Thol Lake Bird Sanctuary',
    slug: 'thol-lake-bird-sanctuary',
    tagline: 'Ramsar Wetland Haven of Migratory Waterfowl Near Ahmedabad',
    shortDescription: 'Shallow freshwater reservoir surrounded by marshland, attracting over 150 species of wintering cranes, pelicans, and flamingos.',
    description: 'Thol Lake is an artificial freshwater lake originally built in 1912 by the Gaekwads of Baroda for irrigation. Designated as a Ramsar Site of International Importance in 2021, the sanctuary covers 7 square kilometers of open water, reeds, and marshlands that serve as a crucial lifeline for thousands of migratory birds on the Central Asian Flyway.',
    detailedDescription: 'During winter months, the lake hosts spectacular gatherings of great white pelicans, Dalmatian pelicans, greater and lesser flamingos, sarus cranes, greylag geese, and various duck species. The tranquil perimeter embankment provides an idyllic walking trail for photographers and nature enthusiasts seeking peace close to Ahmedabad.',
    category: 'Flora & Fauna',
    categorySlug: 'flora-fauna',
    region: 'North Gujarat',
    location: { district: 'Mehsana', state: 'Gujarat', latitude: 23.1436, longitude: 72.3958 },
    historyOrGeography: 'Built in 1912 by the Gaekwad ruler of Baroda; declared a wildlife bird sanctuary in 1988 and declared a Ramsar wetland in 2021.',
    bestTimeToVisit: 'November to February (Peak winter migratory bird arrivals)',
    mainAttractions: [
      'Towering flocks of flamingos and Dalmatian pelicans',
      'The graceful dance of resident Sarus Crane pairs',
      'Scenic embankment walking path for birding and sunrise views',
      'Diverse aquatic flora and water lilies'
    ],
    suggestedActivities: [
      'Early sunrise photography along the calm lake perimeter',
      'Spotting rare migratory waterfowl with binoculars',
      'Cycling around the peaceful buffer zone country lanes',
      'Combining a day visit with nearby Adalaj Stepwell'
    ],
    nearbyDestinations: ['Ahmedabad Historic City', 'Adalaj Stepwell', 'Modhera Sun Temple', 'Nal Sarovar'],
    images: getDbImages('thol-lake-bird-sanctuary'),
    featured: false,
    rating: 4.7,
    entryFee: '₹50 per person on weekdays / ₹60 on weekends',
    timings: '6:00 AM - 5:30 PM (Daily)'
  },
  {
    name: 'Khijadiya Bird Sanctuary',
    slug: 'khijadiya-bird-sanctuary',
    tagline: 'Unique Ramsar Wetland Blending Saltwater and Freshwater Ecosystems',
    shortDescription: 'Internationally protected wetland sanctuary sheltering over 300 bird species with dual freshwater and marine habitats.',
    description: 'Located at the watershed where the Ruparel River meets the Gulf of Kutch, Khijadiya Bird Sanctuary is a globally significant Ramsar wetland covering 6 square kilometers. A series of bunds built before Indian independence created a unique biological marvel: freshwater marshes on one side and saline coastal mudflats on the other.',
    detailedDescription: 'This dual-habitat design supports diverse aquatic ecosystems side-by-side. Birdwatchers can observe freshwater ducks and geese merely meters away from marine shorebirds like gulls, terns, and flamingos. Watchtowers and walking trails allow close views of nesting Indian skimmers, black-necked storks, and great crested grebes.',
    category: 'Flora & Fauna',
    categorySlug: 'flora-fauna',
    region: 'Saurashtra',
    location: { district: 'Jamnagar', state: 'Gujarat', latitude: 22.5186, longitude: 70.165 },
    historyOrGeography: 'Notified as a sanctuary in 1982 and designated as a Ramsar site in 2022 on World Wetlands Day. Created by a check-dam separating sea tides from freshwater inflows.',
    bestTimeToVisit: 'October to March (Winter migratory concentration)',
    mainAttractions: [
      'Dual freshwater and saltwater wetland ecosystems divided by bunds',
      'Three elevated watchtowers offering 360-degree panoramas',
      'Over 300 recorded bird species including black-necked storks',
      'Nesting colonies of painted storks and purple swamphens'
    ],
    suggestedActivities: [
      'Birdwatching along the walking bund between freshwater and marine basins',
      'High-magnification telephoto bird photography from watchtowers',
      'Exploring nearby Jamnagar brass and bandhani silk markets',
      'Visiting Marine National Park at Narara'
    ],
    nearbyDestinations: ['Marine National Park', 'Lakhota Palace', 'Dwarka', 'Shivrajpur Beach'],
    images: getDbImages('khijadiya-bird-sanctuary'),
    featured: false,
    rating: 4.8,
    entryFee: '₹40 (Indians) / ₹200 (Foreigners)',
    timings: '6:30 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Nal Sarovar Bird Sanctuary',
    slug: 'nal-sarovar-bird-sanctuary',
    tagline: 'Gujarat\'s Largest Natural Wetland and Ramsar Waterfowl Paradise',
    shortDescription: 'Sprawling 120 sq km shallow lake studded with 360 islets, hosting millions of wintering migratory birds and traditional boat safaris.',
    description: 'Nal Sarovar is the largest wetland bird sanctuary in Gujarat and one of the largest in India. Covering 120 square kilometers of shallow water with an average depth of just 4 feet, the lake is dotted with 360 small islands (bets). It provides feeding and roosting grounds for up to 250 bird species traveling thousands of miles along the migratory flyway.',
    detailedDescription: 'During the winter months, the lake surface ripples with huge gatherings of flamingos, white storks, glossy ibises, spoonbills, and diverse duck species including shovellers, pintails, and teals. Visitors traverse the serene reed-lined waterways aboard traditional oar-powered wooden boats operated by local Padhar boatmen, who share folk heritage and authentic bird lore.',
    category: 'Flora & Fauna',
    categorySlug: 'flora-fauna',
    region: 'Central Gujarat',
    location: { district: 'Ahmedabad', state: 'Gujarat', latitude: 22.8028, longitude: 72.0394 },
    historyOrGeography: 'Declared a bird sanctuary in 1969 and designated Gujarat\'s first Ramsar site in 2012. It occupies a low-lying tectonic depression between the plains of Saurashtra and Central Gujarat.',
    bestTimeToVisit: 'November to February (Early morning boat rides are recommended)',
    mainAttractions: [
      'Wooden boat rides through endless reed beds and lotus patches',
      'Expansive congregations of greater and lesser flamingos',
      'Observation watchtower on Dhrabla Island in the lake center',
      'Traditional Padhar community folk music and rural hospitality'
    ],
    suggestedActivities: [
      'Sunrise boat safari across tranquil shallow lagoons',
      'Bird photography of pelicans, flamingos, and cormorants',
      'Tasting fresh bajra rotla and village snacks prepared on island stops',
      'Visiting the Nal Sarovar Interpretation Centre'
    ],
    nearbyDestinations: ['Lothal Harappan Port', 'Historic Ahmedabad', 'Thol Bird Sanctuary', 'Sanand'],
    images: getDbImages('nal-sarovar-bird-sanctuary'),
    featured: false,
    rating: 4.7,
    entryFee: '₹75 (Entry fee) + standardized boating charges per boat',
    timings: '6:00 AM - 5:30 PM (Daily)'
  },
  {
    name: 'Purna Wildlife Sanctuary',
    slug: 'purna-wildlife-sanctuary',
    tagline: 'Virgin Teak and Bamboo Rainforests of the Dangs',
    shortDescription: 'Lush tropical moist deciduous sanctuary spanning 160 sq km with highest rainfall in Gujarat, dense bamboo canopies, and hill waterfalls.',
    description: 'Purna Wildlife Sanctuary is an emerald jewel located in the rolling hills of the Dang district. Receiving the highest rainfall in Gujarat, Purna features thick tropical moist deciduous forests dominated by towering teak trees, dense bamboo brakes, and bubbling forest streams that feed into the Purna River.',
    detailedDescription: 'The sanctuary provides refuge for leopards, four-horned antelopes, barking deer, flying squirrels, civets, and hyenas. With over 700 species of flora and rich tribal Dang cultural heritage, Purna offers tranquil trekking paths, eco-tourism campsites at Mahal, and cool nature trails undisturbed by mass commercial tourism.',
    category: 'Flora & Fauna',
    categorySlug: 'flora-fauna',
    region: 'South Gujarat',
    location: { district: 'Dang', state: 'Gujarat', latitude: 20.9231, longitude: 73.6823 },
    historyOrGeography: 'Declared a wildlife sanctuary in 1990 across 160.8 square kilometers in the northern Dangs. It forms an essential wildlife corridor connecting to Maharashtra reserves.',
    bestTimeToVisit: 'September to March (Post-monsoon waterfalls and rich foliage)',
    mainAttractions: [
      'Mahal Eco-tourism campsite along the pristine Purna River',
      'Dense teak and thick bamboo forests with canopy trails',
      'Rich biodiversity of indigenous forest butterflies and orchids',
      'Dang tribal villages celebrating traditional Warli art and lifestyle'
    ],
    suggestedActivities: [
      'Trekking through lush green bamboo glades with forest guides',
      'Birding for emerald doves, gray hornbills, and woodpeckers',
      'Overnight stay in forest eco-huts at Mahal campsite',
      'Visiting nearby Gira Falls and Saputara hill station'
    ],
    nearbyDestinations: ['Saputara Hill Station', 'Gira Falls', 'Don Hill Station', 'Vansda National Park'],
    images: getDbImages('purna-wildlife-sanctuary'),
    featured: false,
    rating: 4.6,
    entryFee: '₹20 (Entry) + vehicle entry fee',
    timings: '8:00 AM - 6:00 PM (Daily)'
  }
];
