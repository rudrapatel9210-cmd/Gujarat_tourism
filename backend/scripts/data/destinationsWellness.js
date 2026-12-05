const { getDbImages } = require('./destinationImagesMap');

module.exports = [
  {
    name: 'Unai Hot Springs',
    slug: 'unai-hot-springs',
    tagline: 'Ancient Geothermal Sulfur Springs with Proven Therapeutic Minerals',
    shortDescription: 'Natural hot sulfur water springs in Navsari district revered for relieving rheumatic ailments, skin conditions, and chronic fatigue.',
    description: 'Unai Hot Springs is a famous natural geothermal sulfur water spring situated near Vansda in the Navsari district. Geothermally heated waters emerge consistently from the ground at a therapeutic temperature of approximately 54°C (129°F). Rich in sulfur, calcium, and mineral salts, the springs have attracted wellness seekers and pilgrims for centuries.',
    detailedDescription: 'According to Ramayana lore, Lord Rama shot an arrow into the earth to create a hot water spring for Maharishi Sharbhanga who was suffering from illness. The complex features segregated public bathing tanks and private baths maintained with modern hygiene standards. A warm soak in these mineral-rich waters is widely renowned for relieving joint pain, arthritis, and skin ailments.',
    category: 'Wellness Tourism',
    categorySlug: 'wellness-tourism',
    region: 'South Gujarat',
    location: { district: 'Navsari', state: 'Gujarat', latitude: 20.8496, longitude: 73.3283 },
    historyOrGeography: 'Geothermal fault spring along the Ambika river basin in the Deccan trap volcanic geology. Historic Unai Mata temple borders the springs.',
    bestTimeToVisit: 'October to March (Pleasantly cool ambient weather enhances warm sulfur baths)',
    mainAttractions: [
      'Natural geothermal hot spring kund with water emerging at ~54°C',
      'Historic Unai Mata Temple located immediately adjacent to the kund',
      'Bathing pools designed for therapeutic hydrotherapy immersion',
      'Tranquil rural surroundings bordering the Sahyadri foothills'
    ],
    suggestedActivities: [
      'Therapeutic warm sulfur water hydrotherapy soak for joints and skin',
      'Visiting the historic Unai Mata shrine and offering prayers',
      'Combining your wellness retreat with nearby Vansda National Park',
      'Sampling freshly made local Gujarati snacks in the temple village'
    ],
    nearbyDestinations: ['Vansda National Park', 'Saputara Hill Station', 'Gira Falls', 'Tithal Beach'],
    images: getDbImages('unai-hot-springs'),
    featured: true,
    rating: 4.6,
    entryFee: 'Free entry (Minimal nominal fee for private bath cubicles)',
    timings: '6:00 AM - 8:00 PM (Daily)'
  },
  {
    name: 'Tuwa Hot Springs',
    slug: 'tuwa-hot-springs',
    tagline: 'Geothermal Geyser Pools Associated with the Pandavas',
    shortDescription: 'Natural boiling sulfur thermal springs near Godhra with three distinct temperature kunds renowned for therapeutic body revitalization.',
    description: 'Tuwa Hot Springs, located in Panchmahal district near Godhra, is one of Gujarat\'s most intriguing natural geothermal phenomena. The site features three distinct natural spring kunds where hot mineral water bubbles to the surface at temperatures hot enough to cook rice, before cooling in secondary tanks to temperatures ideal for therapeutic soaking.',
    detailedDescription: 'Associated with the exile of the Pandavas in the Mahabharata, the springs contain high concentrations of dissolved minerals including sulfur and magnesium. Travelers visit Tuwa for natural balneotherapy to soothe muscular soreness, improve circulation, and alleviate chronic skin conditions amidst peaceful rural surroundings.',
    category: 'Wellness Tourism',
    categorySlug: 'wellness-tourism',
    region: 'Central Gujarat',
    location: { district: 'Panchmahal', state: 'Gujarat', latitude: 22.8123, longitude: 73.5042 },
    historyOrGeography: 'Situated on the tectonic fault line of Central Gujarat. The springs maintain continuous geothermal discharge throughout all seasons.',
    bestTimeToVisit: 'November to February (Cool winter air makes warm thermal soaking deeply relaxing)',
    mainAttractions: [
      'Boiling geothermal spring kund where water bubbles continuously',
      'Three graduated temperature bathing pools for body relaxation',
      'Ancient Shiva temple and Pandava memorial shrines on-site',
      'Serene neem tree groves and rural surroundings'
    ],
    suggestedActivities: [
      'Balneotherapy sulfur water foot and body bath for joint relief',
      'Observing the boiling water phenomena in the primary natural spring',
      'Visiting the ancient on-site Shiva shrine',
      'Day trip combining Tuwa with UNESCO Champaner-Pavagadh'
    ],
    nearbyDestinations: ['Champaner-Pavagadh', 'Vadodara', 'Ratanmahal Sanctuary', 'Dahod'],
    images: getDbImages('tuwa-hot-springs'),
    featured: false,
    rating: 4.5,
    entryFee: 'Free entry',
    timings: '6:00 AM - 7:00 PM (Daily)'
  },
  {
    name: 'Tulsishyam Hot Springs',
    slug: 'tulsishyam-hot-springs',
    tagline: 'Sacred Forest Sulfur Kunds in the Depths of Gir Sanctuary',
    shortDescription: 'Natural geothermal springs with three varying temperature kunds nestled inside Gir forest near a 3,000-year-old Krishna temple.',
    description: 'Tulsishyam is a revered spiritual and wellness destination located deep within the Gir forest in Gir Somnath district. The site is famous for its natural hot sulfur springs comprising three stone kunds with water at varying temperatures, as well as an ancient temple dedicated to Lord Krishna (Shyam) dating back over 3,000 years.',
    detailedDescription: 'The first kund contains scalding hot water, the second warm water, and the third lukewarm water, allowing visitors to experience progressive thermal hydrotherapy. The sulfurous waters are renowned for curative effects on dermatological conditions and rheumatism. Nearby, the road exhibits a fascinating natural gravity-defying optical illusion (magnetic hill).',
    category: 'Wellness Tourism',
    categorySlug: 'wellness-tourism',
    region: 'Saurashtra',
    location: { district: 'Gir Somnath', state: 'Gujarat', latitude: 21.0506, longitude: 71.0189 },
    historyOrGeography: 'Mentioned in the Puranas as Tulsishyam. Located in the heart of the Gir forested hill range with volcanic geothermal aquifers.',
    bestTimeToVisit: 'October to March (Cool winter weather within the lush forest)',
    mainAttractions: [
      'Three sacred hot sulfur spring kunds with distinct water temperatures',
      'Ancient 3,000-year-old black stone idol of Lord Krishna (Tulsishyam)',
      'The famous gravity-defying \'anti-gravity\' magnetic hill phenomenon nearby',
      'Surrounding Gir lion sanctuary forests and scenic hill drives'
    ],
    suggestedActivities: [
      'Therapeutic sulfur water bathing for muscle relaxation and joint care',
      'Testing the anti-gravity optical illusion where vehicles appear to roll uphill',
      'Temple darshan at the ancient Tulsishyam Krishna shrine',
      'Forest road wildlife spotting along the permitted highway corridor'
    ],
    nearbyDestinations: ['Gir National Park', 'Somnath Temple', 'Diu Island', 'Velavadar'],
    images: getDbImages('tulsishyam-hot-springs'),
    featured: true,
    rating: 4.7,
    entryFee: 'Free entry',
    timings: '6:00 AM - 7:00 PM (Daily; forest transit gates close at sunset)'
  },
  {
    name: 'National Salt Satyagraha Memorial & Beach, Dandi',
    slug: 'dandi-memorial-wellness-retreat',
    tagline: 'Quiet Coastal Meditation Oasis and Historic Satyagraha Grounds',
    shortDescription: 'Peaceful coastal retreat in Navsari featuring the National Salt Satyagraha Memorial, solar tree energy, meditative lake, and quiet beach.',
    description: 'Dandi, situated on the Arabian Sea coast of Navsari district, is the historic terminus of Mahatma Gandhi\'s epochal 1930 Salt March. Today, the 15-acre National Salt Satyagraha Memorial has created a world-class wellness and contemplative sanctuary, combining peaceful seaside breezes, a silent artificial lake, meditative walking paths, and solar-powered silence.',
    detailedDescription: 'The memorial features a monumental 40-foot stainless steel A-frame silhouette of Gandhi, life-sized bronze statues of the 80 marchers, and interactive solar salt-making pans. The uncrowded beach, free from noisy commercial activities, offers endless stretches of sand where travelers practice morning yoga, pranayama, and mindful walking amidst ocean waves.',
    category: 'Wellness Tourism',
    categorySlug: 'wellness-tourism',
    region: 'South Gujarat',
    location: { district: 'Navsari', state: 'Gujarat', latitude: 20.8872, longitude: 72.7981 },
    historyOrGeography: 'The historic site where Gandhi broke the British Salt Law on April 6, 1930. The modern memorial was dedicated to the nation on 30 January 2019.',
    bestTimeToVisit: 'October to March (Mild seaside breeze, cool mornings)',
    mainAttractions: [
      'Contemplative 15-acre National Salt Satyagraha Memorial park',
      'Quiet meditative walking paths encircling a tranquil central lake',
      'Life-sized bronze statues depicting the 80 original Satyagrahis',
      'Serene uncrowded Dandi Beach ideal for barefoot meditation and yoga'
    ],
    suggestedActivities: [
      'Mindful walking meditation along the quiet reflective lake perimeter',
      'Sunrise yoga and pranayama on the expansive Dandi shoreline',
      'Participating in hands-on solar salt-making to experience non-violence history',
      'Visiting Saifee Villa where Mahatma Gandhi rested before the salt march'
    ],
    nearbyDestinations: ['Dumas Beach Surat', 'Tithal Beach', 'Unai Hot Springs', 'Navsari Parsi Heritage'],
    images: getDbImages('dandi-memorial-wellness-retreat'),
    featured: false,
    rating: 4.8,
    entryFee: 'Free entry',
    timings: '8:00 AM - 7:00 PM (Memorial open Tuesday-Sunday; Beach open daily)'
  },
  {
    name: 'Dhamma Pitha Vipassana Centre',
    slug: 'dhamma-pitha-vipassana-centre',
    tagline: 'Silent Mindful Vipassana Meditation Sanctuary on the Sabarmati',
    shortDescription: 'Dedicated residential meditation centre offering 10-day silent Vipassana courses in the tradition of Sayagyi U Ba Khin and S.N. Goenka.',
    description: 'Dhamma Pitha (meaning \'Seat of Truth\') is an internationally recognized residential Vipassana meditation center situated amidst lush green farmland near Ranip on the outskirts of Ahmedabad along the Sabarmati river basin. Operating in the tradition of Sayagyi U Ba Khin as taught by S.N. Goenka, the center is a dedicated spiritual oasis designed for mental purification and deep inner peace.',
    detailedDescription: 'The campus features a traditional pagoda with individual meditation cells, two spacious meditation halls, walking paths amidst neem and mango groves, and simple individual living quarters. Courses run for 10 days in complete noble silence (ariya tuṇhībhāva), offering instruction in Anapana breath awareness and Vipassana body sensation observation that relieves deep-seated stress and anxiety.',
    category: 'Wellness Tourism',
    categorySlug: 'wellness-tourism',
    region: 'Central Gujarat',
    location: { district: 'Ahmedabad', state: 'Gujarat', latitude: 23.0885, longitude: 72.5855 },
    historyOrGeography: 'Established under the global Vipassana trust. Founded to impart the non-sectarian ancient Indian technique of mind purification rediscovered by the Buddha.',
    bestTimeToVisit: 'Throughout the year (Advance online course registration required; October-March is coolest)',
    mainAttractions: [
      'Central Pagoda featuring 84 individual meditation cells for deep practice',
      'Quiet wooded gardens with shaded walking pathways for mindful walking',
      'Spacious climate-controlled meditation halls with natural acoustic resonance',
      'Complete environment of noble silence free from digital distraction'
    ],
    suggestedActivities: [
      'Participating in a transformative 10-day residential silent meditation course',
      'Practicing Anapana breath awareness for razor-sharp mental focus',
      'Daily discourse lectures on ancient Indian psychology and living harmoniously',
      'Nourishing the body with pure sattvik vegetarian cuisine'
    ],
    nearbyDestinations: ['Gandhi Ashram Sabarmati', 'Historic Ahmedabad', 'Adalaj Stepwell', 'Thol Bird Sanctuary'],
    images: getDbImages('dhamma-pitha-vipassana-centre'),
    featured: false,
    rating: 4.9,
    entryFee: 'All courses are free of charge (Funded solely by voluntary donations from past students)',
    timings: 'By course schedule only (Strict prior registration required via official portal)'
  },
  {
    name: 'Saputara Nature Cure and Wellness Ashram',
    slug: 'saputara-nature-cure-ashram',
    tagline: 'High-Altitude Sahyadri Naturopathy and Ayurvedic Sanctuary',
    shortDescription: 'Holistic wellness and naturopathy ashram in Saputara offering mud therapy, herbal steam baths, yoga sadhana, and detoxification diets.',
    description: 'Perched in the unpolluted pine and eucalyptus mountain air of Saputara hill station at 1,000 meters elevation, the Saputara Nature Cure and Wellness Ashram is a premier holistic health retreat in South Gujarat. Combining traditional Indian naturopathy (Prakritik Chikitsa) with classical Ayurveda and yogic science, the ashram helps visitors detoxify and restore balance.',
    detailedDescription: 'The center offers certified therapies including mud packs, herbal steam baths, spinal sprays, hydrotherapy, abhyanga oil massages, and acupuncture. Guests follow customized dietary regimens featuring raw organic salads, seasonal herbal juices, and millets grown in the Dang valleys. The combination of pristine mountain climate and naturopathy revitalizes both mind and body.',
    category: 'Wellness Tourism',
    categorySlug: 'wellness-tourism',
    region: 'South Gujarat',
    location: { district: 'Dang', state: 'Gujarat', latitude: 20.579, longitude: 73.7425 },
    historyOrGeography: 'Situated in the Sahyadri mountains with high oxygen concentrations and zero industrial pollution. Run under certified Indian Naturopathy standards.',
    bestTimeToVisit: 'Throughout the year (Monsoon for rejuvenating moisture; winter for refreshing coolness)',
    mainAttractions: [
      'Comprehensive Naturopathy center with mud therapy and hydrotherapy suites',
      'Morning yoga pavilions overlooking mist-covered Sahyadri valleys',
      'Organic herbal garden cultivating over 80 medicinal Western Ghats species',
      'Holistic dietary dining serving customized raw and sattvik menus'
    ],
    suggestedActivities: [
      'Relaxing with therapeutic full-body herbal mud packs and steam baths',
      'Sunrise pranayama and surya namaskar sessions with yoga masters',
      'Learning traditional wellness cooking using indigenous Dang millets',
      'Forest bathing and meditative walking through mountain pine groves'
    ],
    nearbyDestinations: ['Saputara Lake', 'Gira Falls', 'Vansda National Park', 'Don Hill Station'],
    images: getDbImages('saputara-nature-cure-ashram'),
    featured: false,
    rating: 4.7,
    entryFee: 'Consultation & day therapy packages from ₹800; residential packages available',
    timings: '6:00 AM - 7:30 PM (Daily)'
  },
  {
    name: 'Madhavpur Ghed Coastal Retreats',
    slug: 'madhavpur-coastal-wellness-retreat',
    tagline: 'Ayurvedic Sea-Breeze Therapy and Meditation Along Golden Sands',
    shortDescription: 'Coastal wellness haven between Porbandar and Somnath offering sea-facing yoga, Ayurvedic herbal treatments, and peaceful palm groves.',
    description: 'Madhavpur Ghed, blessed with an unbroken expanse of turquoise sea and dense coconut palm groves, has developed into one of Saurashtra\'s most enchanting natural wellness havens. The coastal retreats here leverage the therapeutic power of Thalassotherapy—healing through the ocean air rich in ozone and sea minerals—combined with authentic Saurashtra Ayurvedic traditions.',
    detailedDescription: 'Wellness centers along the Madhavpur coast host sunrise yoga on the beach, Ayurvedic Panchakarma detoxification treatments, and shirodhara using warm herbal sesame oils. The rhythmic roar of the Arabian Sea waves provides a natural soundscape for meditation, relieving mental burnout and chronic anxiety without the clutter of crowded tourist resorts.',
    category: 'Wellness Tourism',
    categorySlug: 'wellness-tourism',
    region: 'Saurashtra',
    location: { district: 'Porbandar', state: 'Gujarat', latitude: 21.2592, longitude: 69.9688 },
    historyOrGeography: 'Situated on the Saurashtra coastal belt known for rich alluvial ghed soil and high coastal ozone content.',
    bestTimeToVisit: 'October to March (Gentle sea breeze, comfortable sun exposure)',
    mainAttractions: [
      'Beachfront open-air yoga shalas facing the turquoise Arabian Sea',
      'Authentic Ayurvedic Panchakarma and herbal oil shirodhara suites',
      'Expansive shade in natural organic coconut and date-palm groves',
      'Pristine unpolluted coastal air rich in ocean negative ions'
    ],
    suggestedActivities: [
      'Morning beach yoga and meditation to the sound of crashing ocean waves',
      'Undergoing rejuvenating Ayurvedic Shirodhara oil therapy',
      'Drinking fresh sweet tender coconut water picked straight from the groves',
      'Sunset walks along the wide golden sand tidal flats'
    ],
    nearbyDestinations: ['Madhavpur Beach', 'Porbandar Kirti Mandir', 'Somnath Temple', 'Gir National Park'],
    images: getDbImages('madhavpur-coastal-wellness-retreat'),
    featured: false,
    rating: 4.6,
    entryFee: 'Package rates vary by resort; public beach areas are free',
    timings: '6:00 AM - 8:00 PM (Daily)'
  },
  {
    name: 'Kabirvad Island & Banyan Sanctuary',
    slug: 'kabirvad-island-sanctuary',
    tagline: 'Meditative River Island Under a 300-Year-Old Giant Banyan Tree Canopy',
    shortDescription: 'Peaceful island retreat in the holy Narmada River completely covered by a colossal 3-acre banyan tree with hundreds of prop roots.',
    description: 'Kabirvad is a remarkable sacred island retreat situated in the middle of the holy Narmada River near Bharuch. The entire island is famously dominated by a colossal, three-century-old Banyan tree (Ficus benghalensis) that has expanded over three acres through hundreds of descending prop roots, creating an awe-inspiring natural emerald canopy.',
    detailedDescription: 'Associated with the 15th-century mystic poet and saint Sant Kabir who is said to have lived and meditated here, the island is reached via a gentle wooden boat ride across the sacred Narmada. The shaded canopy provides cool temperatures even in peak summer, creating a serene sanctuary for silent contemplation, spiritual reading, and reconnecting with nature.',
    category: 'Wellness Tourism',
    categorySlug: 'wellness-tourism',
    region: 'Central Gujarat',
    location: { district: 'Bharuch', state: 'Gujarat', latitude: 21.7583, longitude: 73.125 },
    historyOrGeography: 'Located on an alluvial island in the Narmada River near Shuklatirth. Botanists estimate the single mother banyan tree is over 300 years old.',
    bestTimeToVisit: 'October to March (Pleasant river crossing breezes and comfortable climate)',
    mainAttractions: [
      'Colossal single Banyan tree covering more than 3 acres with 3,000+ aerial prop roots',
      'Tranquil boat journey across the sacred Narmada River to reach the island',
      'Historic Sant Kabir Temple and quiet meditation prayer pavilions',
      'Cool forest canopy microclimate that remains pleasantly cool year-round'
    ],
    suggestedActivities: [
      'Silent meditation and breathwork under the ancient banyan canopy',
      'Peaceful boat cruise across the wide waters of the Narmada River',
      'Reading and reflecting on Sant Kabir\'s timeless mystic dohas (couplets)',
      'Nature photography of labyrinthine aerial root formations'
    ],
    nearbyDestinations: ['Golden Bridge Bharuch', 'Statue of Unity', 'Vadodara', 'Chandod Holy Sangam'],
    images: getDbImages('kabirvad-island-sanctuary'),
    featured: false,
    rating: 4.7,
    entryFee: 'Island entry free; return boat ride approx ₹50 per person',
    timings: '7:00 AM - 6:00 PM (Daily)'
  }
];
