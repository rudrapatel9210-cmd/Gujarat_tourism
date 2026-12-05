const { getDbImages } = require('./destinationImagesMap');

module.exports = [
  {
    name: 'Saputara Hill Station',
    slug: 'saputara-hill-station',
    tagline: 'Gujarat\'s Sole Hill Station in the Mist-Clad Sahyadri Range',
    shortDescription: 'Charming plateau hill retreat perched at 1,000m in the Dang forests with a serene lake, cable car, tribal culture, and cool weather.',
    description: 'Saputara, which literally translates to the \'Abode of Serpents\', is Gujarat\'s only hill station. Perched at an altitude of approximately 1,000 meters on a picturesque plateau in the Sahyadri (Western Ghats) mountain range of Dang district, Saputara enjoys a cool, pleasant climate year-round and transforms into an emerald wonderland with rolling mists during the monsoon.',
    detailedDescription: 'The town centers around the tranquil Saputara Lake, offering row-boating and paddle-boating framed by verdant hills. Attractions include the Governor\'s Hill (Table Top), Sunrise and Sunset Points, the push-button Ropeway cable car across the valley, the Tribal Museum showcasing indigenous Dang artifacts, and the lush Rose Garden and Step Garden.',
    category: 'Weekend Getaways',
    categorySlug: 'weekend-getaways',
    region: 'South Gujarat',
    location: { district: 'Dang', state: 'Gujarat', latitude: 20.5756, longitude: 73.7485 },
    historyOrGeography: 'Situated on the southern tip of Gujarat bordering Maharashtra. In local folklore, Lord Rama spent 11 years of his exile in the surrounding forests.',
    bestTimeToVisit: 'Throughout the year (Monsoon July-September for mists; October-March for cool breezes)',
    mainAttractions: [
      'Saputara Lake boating surrounded by wooded hill slopes',
      'Ropeway cable car flight offering panoramic aerial valley views',
      'Sunset Point and Governor\'s Hill (Table Top) view plateau',
      'Saputara Tribal Museum displaying indigenous Dang culture and Warli craft'
    ],
    suggestedActivities: [
      'Boating on the serene waters of Saputara Lake',
      'Taking the cable car ride across the Sahyadri valley',
      'Trekking to Governor\'s Hill for sunrise views',
      'Shopping for handmade wooden toys and Warli tribal paintings'
    ],
    nearbyDestinations: ['Gira Waterfalls', 'Vansda National Park', 'Purna Sanctuary', 'Don Hill Station'],
    images: getDbImages('saputara-hill-station'),
    featured: true,
    rating: 4.8,
    entryFee: 'Town entry free; Boating ₹50-₹150; Cable car ₹100 per person',
    timings: 'Open 24 hours (Attractions: 8:00 AM - 6:30 PM)'
  },
  {
    name: 'Statue of Unity & Kevadia',
    slug: 'statue-of-unity',
    tagline: 'The World\'s Tallest Monument Rising 182 Metres on the Narmada',
    shortDescription: 'Colossal 182-metre tribute to Sardar Vallabhbhai Patel featuring viewing gallery at 153m, Valley of Flowers, glow garden, and laser light show.',
    description: 'Towering 182 meters (597 feet) above the Narmada River facing the Sardar Sarovar Dam, the Statue of Unity is the tallest statue in the world. Dedicated to Sardar Vallabhbhai Patel, the Iron Man of India who united 562 princely states into a unified republic, the monumental bronze sculpture has transformed Kevadia (Ekta Nagar) into a global weekend travel destination.',
    detailedDescription: 'High-speed express elevators carry visitors up to the 153-meter-high viewing gallery located in the chest of the statue, providing sweeping panoramas of the Narmada River and Vindhya-Satpura ranges. The surrounding destination includes the 24-acre Valley of Flowers, the Ekta Cruise riverboat, the Jungle Safari zoological park, the illuminated Cactus & Butterfly Gardens, and the nightly laser projection mapping show.',
    category: 'Weekend Getaways',
    categorySlug: 'weekend-getaways',
    region: 'Central Gujarat',
    location: { district: 'Narmada', state: 'Gujarat', latitude: 21.838, longitude: 73.7191 },
    historyOrGeography: 'Inaugurated on 31 October 2018 on the 143rd birth anniversary of Sardar Patel. The statue\'s height of 182 meters matches the 182 constituencies of the Gujarat Legislative Assembly.',
    bestTimeToVisit: 'October to March (Pleasant weather; open Tuesday through Sunday, closed Mondays)',
    mainAttractions: [
      'High-speed elevator ride to the 153-meter observation viewing gallery',
      'Grand evening Laser Projection Mapping Show on the statue surface',
      'Valley of Flowers spanning over 24 acres of vibrant blossoms',
      'Ekta Cruise boat ride across the Narmada River towards the dam'
    ],
    suggestedActivities: [
      'Viewing the engineering museum in the pedestal base of the statue',
      'Witnessing the synchronised musical laser show at 7:00 PM',
      'Cycling around the scenic riverfront promenade on electric bikes',
      'Exploring the Sardar Patel Zoological Jungle Safari Park'
    ],
    nearbyDestinations: ['Shoolpaneshwar Sanctuary', 'Zarwani Falls', 'Sardar Sarovar Dam', 'Champaner-Pavagadh'],
    images: getDbImages('statue-of-unity'),
    featured: true,
    rating: 4.9,
    entryFee: 'Basic Entry ₹150; Viewing Gallery ticket ₹380 per adult (includes all transport)',
    timings: '8:00 AM - 6:00 PM (Closed every Monday for maintenance)'
  },
  {
    name: 'Polo Forest',
    slug: 'polo-forest',
    tagline: 'Ancient 15th-Century Medieval Temple Ruins Hidden in the Aravalli Hills',
    shortDescription: 'Verdant archaeological forest retreat along the Harnav River concealing 15th-century carved Jain and Hindu ruins, check-dams, and campsites.',
    description: 'Polo Forest is an enchanting historical and ecological retreat nestled in the foothills of the Aravalli range in Sabarkantha district. Spanning over 400 square kilometers along the gentle Harnav River, the forest conceals the stone ruins of the ancient medieval city of Polo, constructed in the 10th to 15th centuries by the Parihar and Idar dynasties.',
    detailedDescription: 'The forest contains exquisite ruins of carved Jain and Shiva temples, including the Vireshwar Mahadev Temple, the Shiv Shakti temple, and stepped water pavilions partially reclaimed by nature. Surrounded by steep rocky hills, dense deciduous vegetation, and seasonal streams, Polo is a paradise for weekend trekkers, photographers, and campers seeking tranquility.',
    category: 'Weekend Getaways',
    categorySlug: 'weekend-getaways',
    region: 'North Gujarat',
    location: { district: 'Sabarkantha', state: 'Gujarat', latitude: 23.9535, longitude: 73.2389 },
    historyOrGeography: 'The ancient city of Polo was founded by the Parihar kings of Idar in the 10th century CE. The name \'Polo\' originates from the Marwari word \'pol\', meaning gateway into Rajasthan.',
    bestTimeToVisit: 'August to February (Post-monsoon river flows and verdant jungle greenery)',
    mainAttractions: [
      '15th-century carved Jain temples with ornate stone pillars and domes',
      'Harnav River riverside check-dam and peaceful water cascades',
      'Vireshwar Temple nestled in dense forested groves',
      'Scenic trekking routes ascending to the ancient Hilltop Fortress'
    ],
    suggestedActivities: [
      'Trekking through lush forested trails to ancient stone ruins',
      'Heritage photography of moss-covered temple carvings',
      'Relaxing by the calm waters of the Harnav check-dam',
      'Birdwatching for over 275 recorded avian species'
    ],
    nearbyDestinations: ['Idar Fort', 'Shamlaji Temple', 'Himmatnagar', 'Taranga Hills'],
    images: getDbImages('polo-forest'),
    featured: true,
    rating: 4.8,
    entryFee: 'Free entry (Eco-campsite and guided trek packages available)',
    timings: '6:00 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Wilson Hills',
    slug: 'wilson-hills',
    tagline: 'Secluded Sahyadri Peak with Rare Views of the Arabian Sea',
    shortDescription: 'Serene hill station near Dharampur perched at 750m elevation, famous for marble monument barakhamba, cooling sea breezes, and ozone points.',
    description: 'Wilson Hills is a picturesque, uncrowded hill station nestled in the Sahyadri range of Valsad district, near the town of Dharampur. Standing at an elevation of roughly 750 meters above sea level, it holds the rare distinction of being one of the few hill stations in India from where the distant shimmering waters of the Arabian Sea can be glimpsed on clear sunny days.',
    detailedDescription: 'Developed in 1927 by the Maharaja Vijay Devji of Dharampur and named in honor of Lord Wilson (then Governor of Bombay), the hilltop features the iconic Barakhamba monument—a graceful marble pavilion with 12 open pillars. Wilson Hills boasts several vantage points, including Ozone Valley, Shankar Waterfall, and lush mango orchard country roads.',
    category: 'Weekend Getaways',
    categorySlug: 'weekend-getaways',
    region: 'South Gujarat',
    location: { district: 'Valsad', state: 'Gujarat', latitude: 20.4998, longitude: 73.2386 },
    historyOrGeography: 'Established in 1927 by the princely rulers of Dharampur. Located in the Western Ghats bio-reserve with heavy monsoon precipitation.',
    bestTimeToVisit: 'July to February (Monsoon for roaring waterfalls; winter for cool clear vistas)',
    mainAttractions: [
      'Barakhamba Marble Monument perched at the highest summit point',
      'Ozone Valley Point known for refreshing sea and mountain air',
      'Panoramic viewpoints overlooking deep Sahyadri forest valleys',
      'Shankar Waterfalls cascading through nearby mountain slopes'
    ],
    suggestedActivities: [
      'Picnicking at the breezy Barakhamba marble monument pavilion',
      'Trekking along downhill paths to discover hidden mountain streams',
      'Enjoying fresh organic honey and local Valsadi Alphonso mangoes',
      'Visiting the Lady Wilson Museum in nearby Dharampur'
    ],
    nearbyDestinations: ['Tithal Beach', 'Dharampur Lady Wilson Museum', 'Saputara', 'Vansda National Park'],
    images: getDbImages('wilson-hills'),
    featured: false,
    rating: 4.6,
    entryFee: 'Free entry',
    timings: '6:00 AM - 7:00 PM (Daily)'
  },
  {
    name: 'Zarwani Waterfalls',
    slug: 'zarwani-waterfalls',
    tagline: 'Hidden Forest Cascade in the Heart of Shoolpaneshwar',
    shortDescription: 'Scenic natural waterfall deep within the Shoolpaneshwar forest hills, featuring emerald natural pools and eco-tourism campsites.',
    description: 'Located deep inside the Shoolpaneshwar Wildlife Sanctuary in Narmada district, Zarwani Waterfalls is a pristine eco-tourism retreat. Tucked away within a shaded gorge of dense teak and bamboo trees, the perennial stream plunges over smooth rock faces into a calm natural pool where visitors can wade and cool off amidst pure nature.',
    detailedDescription: 'The Gujarat Forest Department operates an eco-campsite at Zarwani equipped with forest cottages, dining shelters, and guided nature walks. Wading through knee-deep crystal-clear forest streams to reach the falls while listening to native songbirds makes Zarwani a refreshing weekend escape, especially when combined with a trip to the nearby Statue of Unity.',
    category: 'Weekend Getaways',
    categorySlug: 'weekend-getaways',
    region: 'Central Gujarat',
    location: { district: 'Narmada', state: 'Gujarat', latitude: 21.8028, longitude: 73.7667 },
    historyOrGeography: 'Situated 28 kilometers from Rajpipla and 14 km from the Statue of Unity in the Satpura-Vindhya hill convergence.',
    bestTimeToVisit: 'August to February (Post-monsoon full stream flows and lush surroundings)',
    mainAttractions: [
      'Forest waterfall dropping into a tranquil rock-enclosed swimming pool',
      'Stream wading trek through smooth river boulders and bamboo groves',
      'Zarwani Eco-campsite managed by local tribal eco-guides',
      'Rich biodiversity of forest butterflies, dragonflies, and birds'
    ],
    suggestedActivities: [
      'Wading through cool forest streams towards the hidden waterfall pool',
      'Forest canopy nature walk with local tribal naturalists',
      'Overnight camping at the Zarwani forest eco-cottages',
      'Combining your trip with Kevadia and the Statue of Unity'
    ],
    nearbyDestinations: ['Statue of Unity', 'Shoolpaneshwar Sanctuary', 'Sardar Sarovar Dam', 'Rajpipla Palaces'],
    images: getDbImages('zarwani-waterfalls'),
    featured: false,
    rating: 4.7,
    entryFee: '₹20-₹40 per person + vehicle entry permit',
    timings: '7:00 AM - 5:30 PM (Daily)'
  },
  {
    name: 'Don Hill Station',
    slug: 'don-hill-station',
    tagline: 'Gujarat\'s Highest Inhabited Village and Pristine Hill Haven',
    shortDescription: 'Untouched hill village at 1,070m altitude in the Dangs, offering cooler temperatures than Saputara, lush valleys, and tribal hospitality.',
    description: 'Situated at an elevation of 1,070 meters in the southern Dang district, Don is the highest inhabited village in Gujarat and an emerging tranquil weekend hill station. Located about 30 kilometers from Saputara, Don remains beautifully untouched by commercial crowds, offering crisp mountain air, pristine grasslands, and dramatic panoramic vistas across the Sahyadri mountains.',
    detailedDescription: 'The hill village is surrounded by rolling terraced farmland cultivated by the indigenous Dangi tribal community. A scenic stairway leads to Dronacharya Hill, where legends say the epic Mahabharata master meditated. With average temperatures considerably cooler than the plains, Don is becoming a favorite weekend trekking and glamping retreat.',
    category: 'Weekend Getaways',
    categorySlug: 'weekend-getaways',
    region: 'South Gujarat',
    location: { district: 'Dang', state: 'Gujarat', latitude: 20.7303, longitude: 73.8117 },
    historyOrGeography: 'Named after Guru Dronacharya of the Mahabharata. At 1,070 meters, it is situated higher than neighboring Saputara.',
    bestTimeToVisit: 'July to February (Monsoon for misty cloudscapes; winter for crisp cool weather)',
    mainAttractions: [
      'Dronacharya Hill summit viewpoints and meditation cave',
      'Panoramic 360-degree views across Sahyadri mountain ridges',
      'Rolling green pastures and organic tribal farming terraces',
      'Peaceful walking trails free from automotive pollution'
    ],
    suggestedActivities: [
      'Trekking to Dronacharya Hill summit along stone-carved steps',
      'Camping under star-lit skies in the pristine mountain atmosphere',
      'Tasting authentic wood-fired organic Nagli (finger millet) rotla',
      'Photographing mountain cloud inversions during early mornings'
    ],
    nearbyDestinations: ['Saputara Hill Station', 'Gira Falls', 'Purna Wildlife Sanctuary', 'Vansda National Park'],
    images: getDbImages('don-hill-station'),
    featured: false,
    rating: 4.6,
    entryFee: 'Free entry',
    timings: 'Open 24 hours (Daylight travel recommended due to mountain ghats)'
  },
  {
    name: 'Gira Waterfalls',
    slug: 'gira-waterfalls-waghai',
    tagline: 'Spectacular 30-Metre Basalt Plunge on the Ambika River',
    shortDescription: 'Roaring 30-metre seasonal waterfall near Waghai dropping over dark basalt cliffs into the Ambika River, surrounded by tribal craft stalls.',
    description: 'Located near Waghai in the Dang district along the highway to Saputara, Gira Waterfalls is one of the most spectacular natural spectacles in Gujarat. Formed where the Gira River leaps over a 30-meter sheer basalt volcanic cliff to merge with the Ambika River, the waterfall creates a thunderous roar and clouds of misty spray during and after the monsoon season.',
    detailedDescription: 'The surrounding area is shaded by thick teak and bamboo forests. Local tribal artisans operate craft stalls near the viewing terrace, selling handcrafted bamboo furniture, wind chimes, tribal bows, and forest herbal honey. Its convenient location makes it an essential stop for travelers driving towards Saputara.',
    category: 'Weekend Getaways',
    categorySlug: 'weekend-getaways',
    region: 'South Gujarat',
    location: { district: 'Dang', state: 'Gujarat', latitude: 20.7511, longitude: 73.5583 },
    historyOrGeography: 'Formed by the Deccan Traps basalt volcanic geology. Fed by the monsoon waters of the Western Ghats catchment.',
    bestTimeToVisit: 'July to November (Peak water discharge during monsoon and post-monsoon)',
    mainAttractions: [
      'Thunderous 30-meter waterfall plunging over black volcanic basalt rock',
      'Pristine Ambika River confluence and scenic wooded banks',
      'Tribal bamboo handicraft market offering authentic handmade goods',
      'Waghai Botanical Garden and bio-diversity conservation center nearby'
    ],
    suggestedActivities: [
      'Photography of the cascading waterfall and rainbow mist formations',
      'Browsing and purchasing handcrafted bamboo artifacts from tribal artisans',
      'Visiting the nearby Waghai Botanical Garden, one of the largest in Gujarat',
      'Enjoying hot tea and roasted sweet corn at the scenic viewpoint'
    ],
    nearbyDestinations: ['Saputara Hill Station', 'Waghai Botanical Garden', 'Vansda National Park', 'Unai Hot Springs'],
    images: getDbImages('gira-waterfalls-waghai'),
    featured: false,
    rating: 4.7,
    entryFee: '₹10-₹20 entry fee; ₹50 vehicle parking',
    timings: '8:00 AM - 6:00 PM (Daily)'
  },
  {
    name: 'Taranga Hills',
    slug: 'taranga-hills',
    tagline: '12th-Century White Marble Ajitnath Temple on Sacred Granite Peaks',
    shortDescription: 'Peaceful hilltop pilgrimage and nature retreat in Mehsana featuring the historic 12th-century Jain temple of King Kumarapala and Buddhist caves.',
    description: 'Taranga Hills is a serene spiritual and nature getaway nestled in the Mehsana district of North Gujarat. Crowned by the monumental 12th-century Ajitnath Jain Temple constructed by the Solanki king Kumarapala, the hill rises abruptly from the surrounding plains amidst rugged yellow and white granite outcrops and dry deciduous scrub forest.',
    detailedDescription: 'The magnificent temple features exquisite Maru-Gurjara stone architecture with towering spires, 50-foot carved ceilings, and a colossal 2.75-meter high red stone idol of the 2nd Tirthankara, Lord Ajitnath. Nearby rock formations also preserve 4th-century Buddhist rock carvings and caves of Tara Devi, making Taranga a captivating weekend retreat.',
    category: 'Weekend Getaways',
    categorySlug: 'weekend-getaways',
    region: 'North Gujarat',
    location: { district: 'Mehsana', state: 'Gujarat', latitude: 23.9986, longitude: 72.7042 },
    historyOrGeography: 'Built in 1161 CE by the Chaulukya King Kumarapala under the guidance of Acharya Hemachandra. Situated on the rugged Aravalli foothill ridges.',
    bestTimeToVisit: 'October to March (Pleasant winter sunshine for hill climbing)',
    mainAttractions: [
      'Magnificent 12th-century white-and-red stone Ajitnath Temple',
      'Historic 4th-century Buddhist rock caves and carvings of goddess Tara',
      'Panoramic granite cliff viewpoints overlooking the Sabarmati valley',
      'Scenic heritage train journey on the historic hill railway line'
    ],
    suggestedActivities: [
      'Exploring the intricate medieval stone architecture and sanctum',
      'Trekking up the granite hill ridges to ancient Buddhist rock shelters',
      'Photography of the towering temple shikhara against rugged rocky peaks',
      'Tasting authentic pure Jain sattvik meals at the pilgrim dharamshalas'
    ],
    nearbyDestinations: ['Vadnagar Historic Town', 'Modhera Sun Temple', 'Rani ki Vav Patan', 'Polo Forest'],
    images: getDbImages('taranga-hills'),
    featured: false,
    rating: 4.6,
    entryFee: 'Free entry',
    timings: '6:00 AM - 6:00 PM (Daily)'
  }
];
