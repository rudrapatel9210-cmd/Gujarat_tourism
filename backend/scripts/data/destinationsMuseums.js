const { getDbImages } = require('./destinationImagesMap');

module.exports = [
  {
    name: 'Calico Museum of Textiles',
    slug: 'calico-museum-of-textiles',
    tagline: 'The World\'s Premier Museum of Indian Handmade Fabrics',
    shortDescription: 'Internationally celebrated textile museum in Ahmedabad housing five centuries of rare royal court fabrics, brocades, and temple hangings.',
    description: 'The Calico Museum of Textiles is universally acknowledged by scholars as the foremost museum of Indian textiles in the world. Founded in 1949 by pioneering industrialists Gautam Sarabhai and Gira Sarabhai, the museum is housed within the serene retreat of the Sarabhai estate in Shahibaug, surrounded by wooded gardens and authentic Gujarati wooden haveli courtyards.',
    detailedDescription: 'The museum holds an incomparable collection of fabrics dating from the 15th to the 19th centuries, including Mughal court textiles, Pichhwais of Nathdwara, Kashmiri pashmina shawls, tie-and-dye bandhani, and double-ikat Patola silks. The collection also features South Indian bronze sculptures, miniature paintings, and carved wooden haveli architecture.',
    category: 'Museums',
    categorySlug: 'museums',
    region: 'Central Gujarat',
    location: { district: 'Ahmedabad', state: 'Gujarat', latitude: 23.0567, longitude: 72.5833 },
    historyOrGeography: 'Inaugurated in 1949 by Prime Minister Jawaharlal Nehru. Managed by the Sarabhai Foundation to preserve India\'s living textile heritage.',
    bestTimeToVisit: 'October to March (Guided tours operate by prior online reservation only)',
    mainAttractions: [
      'Priceless 15th to 19th-century royal Mughal and regional court textiles',
      'Sacred hand-painted temple cloths (Pichhwai and Kalamkari)',
      'Intricate Gujarat double-ikat Patola and tie-and-dye Bandhani fabrics',
      'Exquisite carved Gujarati wooden haveli architecture and courtyards'
    ],
    suggestedActivities: [
      'Joining the specialized guided morning curatorial tour',
      'Studying antique hand-weaving and natural dyeing techniques',
      'Appreciating vintage South Indian bronze icons and Jain miniature manuscripts',
      'Walking through the tranquil wooded gardens of the Sarabhai compound'
    ],
    nearbyDestinations: ['Gandhi Ashram Sabarmati', 'Historic Ahmedabad', 'Adalaj Stepwell', 'Auto World Vintage Museum'],
    images: getDbImages('calico-museum-of-textiles'),
    featured: true,
    rating: 4.9,
    entryFee: 'Free entry (Strictly requires prior online booking through official website)',
    timings: 'Guided Tour: 10:15 AM - 1:00 PM (Closed Wednesdays and public holidays)'
  },
  {
    name: 'Baroda Museum and Picture Gallery',
    slug: 'baroda-museum-picture-gallery',
    tagline: 'Sayajirao\'s Grand Indo-Saracenic Palace of World Antiquities',
    shortDescription: 'Historic 1894 museum in Sayaji Baug Vadodara housing an authentic Egyptian mummy, 22-metre blue whale skeleton, and European art.',
    description: 'Commissioned in 1894 by the visionary reformist Maharaja Sayajirao Gaekwad III, the Baroda Museum and Picture Gallery is one of the most prominent museums in Western India. Located within the lush Sayaji Baug public park, the museum building is an Indo-Saracenic masterpiece designed by British architects Robert Chisholm and Major R.N. Mant.',
    detailedDescription: 'The museum exhibits an astonishing encyclopedic range of global treasures: a 2,500-year-old genuine Egyptian mummy, the massive 22-meter skeleton of a blue whale washed ashore in 1972, Harappan artifacts from Lothal, Greco-Roman sculptures, and Chinese porcelain. The adjoining Picture Gallery showcases masterworks by Veronese, Giordano, Turner, and legendary British portraitists.',
    category: 'Museums',
    categorySlug: 'museums',
    region: 'Central Gujarat',
    location: { district: 'Vadodara', state: 'Gujarat', latitude: 22.3135, longitude: 73.1812 },
    historyOrGeography: 'Founded in 1894 by Maharaja Sayajirao Gaekwad III. Modeled after London\'s Victoria and Albert Museum and Science Museum.',
    bestTimeToVisit: 'October to March (Pleasant weather for strolling through Sayaji Baug gardens)',
    mainAttractions: [
      'Authentic 2,500-year-old Egyptian mummy and sarcophagus',
      'Colossal 22-meter articulated blue whale skeleton in the natural history wing',
      'Harappan antiquities excavated from Lothal and Saurashtra sites',
      'Renowned European oil painting collection including works by Veronese and Turner'
    ],
    suggestedActivities: [
      'Marveling at the ancient Egyptian mummy and archaeological exhibits',
      'Touring the European art gallery with classical European oil canvases',
      'Riding the heritage mini toy train through Sayaji Baug park',
      'Visiting the adjacent Vadodara Planetarium'
    ],
    nearbyDestinations: ['Laxmi Vilas Palace', 'Maharaja Fateh Singh Museum', 'Champaner-Pavagadh', 'Kirti Mandir Vadodara'],
    images: getDbImages('baroda-museum-picture-gallery'),
    featured: true,
    rating: 4.7,
    entryFee: '₹20 (Indians) / ₹200 (Foreigners)',
    timings: '10:30 AM - 5:00 PM (Closed on government gazetted holidays)'
  },
  {
    name: 'Sardar Vallabhbhai Patel National Memorial',
    slug: 'sardar-patel-national-memorial',
    tagline: 'Mughal Royal Palace Honoring the Iron Man of India',
    shortDescription: 'Grand museum housed in Shah Jahan\'s 1622 Moti Shahi Mahal palace, featuring 3D holographic exhibits on Sardar Patel and India\'s unification.',
    description: 'Located in the Shahibaug quarter of Ahmedabad, the Sardar Vallabhbhai Patel National Memorial is housed within the historic Moti Shahi Mahal, a magnificent Mughal royal palace built between 1618 and 1622 by Prince Khurram (later Emperor Shah Jahan). Surrounded by manicured Mughal gardens, the palace now serves as a state-of-the-art interactive memorial honoring Sardar Patel.',
    detailedDescription: 'The memorial features cutting-edge 3D holographic projection rooms, interactive touchscreens, and authentic archives documenting the integration of 562 princely states. A wing is also dedicated to Nobel laureate Rabindranath Tagore, who stayed in this palace in 1878 as a teenager and wrote his famous ghost story \'The Hungry Stones\' (Kshudhit Pashan).',
    category: 'Museums',
    categorySlug: 'museums',
    region: 'Central Gujarat',
    location: { district: 'Ahmedabad', state: 'Gujarat', latitude: 23.0617, longitude: 72.5936 },
    historyOrGeography: 'Constructed in 1622 CE by Mughal Emperor Shah Jahan during his governorship of Gujarat. Converted into Sardar Patel Memorial in 1978.',
    bestTimeToVisit: 'October to March (Comfortable daytime temperatures)',
    mainAttractions: [
      'Interactive 3D holographic theatre presenting Sardar Patel\'s life',
      'Exhibition tracing the diplomatic integration of 562 Indian princely states',
      'Mughal architectural palace with arched verandas and central fountains',
      'The historic Rabindranath Tagore room where \'The Hungry Stones\' was conceived'
    ],
    suggestedActivities: [
      'Watching the 3D multimedia documentary on India\'s freedom struggle',
      'Exploring Mughal vaulted ceilings and historic riverfront balconies',
      'Evening sound and light laser show on the palace facade',
      'Walking through the tranquil landscaped gardens'
    ],
    nearbyDestinations: ['Sabarmati Ashram', 'Calico Museum', 'Historic Ahmedabad', 'Adalaj Stepwell'],
    images: getDbImages('sardar-patel-national-memorial'),
    featured: false,
    rating: 4.7,
    entryFee: '₹30 (Adults) / ₹10 (Children); 3D show charges extra',
    timings: '9:30 AM - 5:30 PM (Closed Mondays)'
  },
  {
    name: 'Kutch Museum',
    slug: 'kutch-museum-bhuj',
    tagline: 'Gujarat\'s Oldest Museum Preserving Kutchi Tribal & Maritime Antiquities',
    shortDescription: 'Founded in 1877 in Bhuj, showcasing 1st-century Kshatrapa inscriptions, extinct Kutchi script coins, tribal textiles, and camel bone carvings.',
    description: 'Founded in 1877 by Maharao Khengarji III of Cutch, the Kutch Museum in Bhuj is the oldest museum in Gujarat. Overlooking the serene Hamirsar Lake, this Gothic-Italianate stone building preserves the distinct cultural, linguistic, and archaeological heritage of the border district of Kutch.',
    detailedDescription: 'Among its most prized possessions are 1st-century CE stone inscriptions of the Western Kshatrapas (the oldest Kshatrapa inscriptions found in India), coins of the former Kutch princely state minted in the extinct Kutchi script, weaponry, tribal embroidery samples from the Rabari and Ahir communities, and intricate camel bone carvings.',
    category: 'Museums',
    categorySlug: 'museums',
    region: 'Kutch',
    location: { district: 'Kutch', state: 'Gujarat', latitude: 23.2505, longitude: 69.6644 },
    historyOrGeography: 'Established in 1877 as the Fergusson Museum, named after Sir James Fergusson, Governor of Bombay. Rebuilt and renovated after the 2001 earthquake.',
    bestTimeToVisit: 'October to March (Rann Utsav season and pleasant desert weather)',
    mainAttractions: [
      '1st-century CE Western Kshatrapa stone inscriptions',
      'Rare coins minted in the extinct Kutchi script and princely bullion',
      'Ethnological gallery of Rabari, Ahir, and Meghwal tribal costumes and silver ornaments',
      '18th-century royal cannons, flintlocks, and Kutchi swords'
    ],
    suggestedActivities: [
      'Studying ancient Sanskrit and Prakrit stone epigraphs',
      'Examining authentic mirror-work embroidery and tribal jewelry',
      'Walking along Hamirsar Lake promenade just opposite the museum',
      'Visiting nearby Prag Mahal and Aina Mahal palaces'
    ],
    nearbyDestinations: ['Prag Mahal & Aina Mahal', 'Hamirsar Lake', 'Dholavira', 'Mandvi Beach'],
    images: getDbImages('kutch-museum-bhuj'),
    featured: false,
    rating: 4.6,
    entryFee: '₹10 (Indians) / ₹50 (Foreigners)',
    timings: '10:00 AM - 1:00 PM, 2:30 PM - 5:00 PM (Closed Wednesdays and public holidays)'
  },
  {
    name: 'Watson Museum',
    slug: 'watson-museum-rajkot',
    tagline: 'Saurashtra\'s Colonial Vault of Indus Artifacts and Princely Lore',
    shortDescription: 'Historic 1888 museum in Rajkot\'s Jubilee Garden exhibiting Harappan Mohenjo-daro & Lothal artifacts, royal portraits, and medieval arms.',
    description: 'Situated in the pleasant Jubilee Garden of Rajkot, the Watson Museum is one of Saurashtra\'s oldest and most prestigious cultural institutions. Established in 1888 to honor Colonel John Watson, the British Political Agent of Kathiawar from 1881 to 1889, the museum preserves priceless collections gathered from princely states across the peninsula.',
    detailedDescription: 'The museum exhibits an extraordinary selection of Indus Valley civilization terracotta seals and pottery from Saurashtra excavations, 3rd-century Kshatrapa coins, 13th-century stone sculptures, royal Kathiawari silver hookahs, and textiles. The entrance is graced by a commanding marble statue of Queen Victoria sculpted in London.',
    category: 'Museums',
    categorySlug: 'museums',
    region: 'Saurashtra',
    location: { district: 'Rajkot', state: 'Gujarat', latitude: 22.3039, longitude: 70.8022 },
    historyOrGeography: 'Opened in 1888 by the Governor of Bombay, Lord Reay. Houses artifacts reflecting the history of Kathiawar\'s 200+ princely states.',
    bestTimeToVisit: 'October to March (Pleasant climate for garden and museum visits)',
    mainAttractions: [
      'Harappan and Indus Valley terracotta artifacts, seals, and pottery',
      'Marble statue of Queen Victoria carved in London in 1899',
      'Ancient copper-plate royal grants and coin collections from 3rd century CE',
      'Saurashtra princely arms, chainmail armor, and decorated scabbards'
    ],
    suggestedActivities: [
      'Browsing the archaeological gallery of ancient Indus seals',
      'Photographing colonial architecture within Jubilee Garden',
      'Exploring Rajkot\'s Mahatma Gandhi High School (Alfred High School) nearby',
      'Tasting authentic Kathiyawadi pedas and street snacks'
    ],
    nearbyDestinations: ['Alfred High School Rajkot', 'Uparkot Junagadh', 'Somnath Temple', 'Dakor'],
    images: getDbImages('watson-museum-rajkot'),
    featured: false,
    rating: 4.5,
    entryFee: '₹10 (Indians) / ₹50 (Foreigners)',
    timings: '9:30 AM - 6:00 PM (Closed 2nd & 4th Saturdays, Sundays, and public holidays)'
  },
  {
    name: 'Kirti Mandir Memorial Museum',
    slug: 'kirti-mandir-porbandar',
    tagline: 'The Sacred Birthplace of Mahatma Gandhi on the Arabian Coast',
    shortDescription: 'National memorial in Porbandar centered around the three-storey 17th-century ancestral house where Mahatma Gandhi was born in 1869.',
    description: 'Kirti Mandir is the revered memorial temple built adjacent to the ancestral home of Mohandas Karamchand Gandhi in Porbandar, where the Father of the Nation was born on October 2, 1869. The complex was constructed in 1950 by industrialist Nanji Kalidas Mehta to symbolize the universal ideals of truth and non-violence.',
    detailedDescription: 'The 79-foot high monument (representing Gandhi\'s 79 years of life) incorporates architectural motifs from Hindu, Buddhist, Jain, Parsi, Christian, and Islamic traditions to signify religious harmony. Visitors can walk through the original three-storey 17th-century ancestral haveli, view the exact room where Kasturba and Gandhi lived, and explore a museum with rare photographs and personal letters.',
    category: 'Museums',
    categorySlug: 'museums',
    region: 'Saurashtra',
    location: { district: 'Porbandar', state: 'Gujarat', latitude: 21.6419, longitude: 69.6006 },
    historyOrGeography: 'The ancestral haveli was built in the 17th century by Harjivan Gandharva. The memorial temple was completed in May 1950 and inaugurated by Sardar Patel.',
    bestTimeToVisit: 'October to March (Pleasant coastal breezes; special events on Gandhi Jayanti Oct 2)',
    mainAttractions: [
      'The original 3-storey ancestral home where Mahatma Gandhi was born',
      'The 79-foot high central spire symbolizing Gandhi\'s 79-year life span',
      'Extensive photo gallery depicting Gandhi\'s South African and Indian struggles',
      'Library holding rare books, letters, and spinning charkha models'
    ],
    suggestedActivities: [
      'Quiet contemplation at the marked birth-spot of Mahatma Gandhi',
      'Walking through the narrow wooden stairways of the 17th-century haveli',
      'Visiting the adjacent Kasturba Gandhi ancestral house',
      'Walking to the nearby Porbandar beach and bird sanctuary'
    ],
    nearbyDestinations: ['Porbandar Bird Sanctuary', 'Madhavpur Beach', 'Barda Wildlife Sanctuary', 'Dwarka'],
    images: getDbImages('kirti-mandir-porbandar'),
    featured: true,
    rating: 4.8,
    entryFee: 'Free entry',
    timings: '7:30 AM - 7:00 PM (Daily)'
  },
  {
    name: 'Maharaja Fateh Singh Museum',
    slug: 'maharaja-fateh-singh-museum',
    tagline: 'Royal Art Sanctuary Housing Original Raja Ravi Varma Masterpieces',
    shortDescription: 'Museum in Vadodara\'s Laxmi Vilas Palace estate exhibiting the world\'s largest private collection of Raja Ravi Varma paintings and European bronzes.',
    description: 'Housed within the sprawling royal compound of the Laxmi Vilas Palace in Vadodara, the Maharaja Fateh Singh Museum was originally built as a royal school for Maharaja Sayajirao Gaekwad III\'s children. In 1961, it was converted into an exceptional public museum to house the royal Gaekwad dynasty\'s peerless art collection.',
    detailedDescription: 'The museum holds world renown for possessing the single largest private collection of original oil paintings by Raja Ravi Varma, who was commissioned by the Maharaja to paint mythological scenes and royal portraits. The gallery also showcases European oil paintings, copies of Italian Renaissance masters, Japanese bronzes, and marble statues by celebrated sculptors like Felici.',
    category: 'Museums',
    categorySlug: 'museums',
    region: 'Central Gujarat',
    location: { district: 'Vadodara', state: 'Gujarat', latitude: 22.2936, longitude: 73.1908 },
    historyOrGeography: 'Constructed in the 1880s as the Motibaug school; inaugurated as an art museum in 1961 by Maharaja Fatehsinghrao Gaekwad.',
    bestTimeToVisit: 'October to March (Pleasant weather for touring palace grounds)',
    mainAttractions: [
      'The world\'s largest private collection of original Raja Ravi Varma canvases',
      'Classical Italian and European Renaissance reproduction paintings',
      'Exquisite 19th-century bronze and marble sculptures by Italian master Felici',
      'Sayajirao\'s personal collections of Japanese and Chinese porcelain'
    ],
    suggestedActivities: [
      'Admiring iconic Raja Ravi Varma oil paintings of Hindu epics',
      'Audio-guided tour of royal Gaekwad family memorabilia and portraits',
      'Touring the adjacent monumental Laxmi Vilas Palace and royal gardens',
      'Visiting the Vadodara central historic market'
    ],
    nearbyDestinations: ['Laxmi Vilas Palace', 'Baroda Museum Sayaji Baug', 'Champaner-Pavagadh', 'Statue of Unity'],
    images: getDbImages('maharaja-fateh-singh-museum'),
    featured: false,
    rating: 4.8,
    entryFee: '₹100 (Indians) / ₹250 (Foreigners) (Includes audio guide)',
    timings: '10:00 AM - 5:30 PM (Closed Mondays and public holidays)'
  },
  {
    name: 'Auto World Vintage Car Museum',
    slug: 'auto-world-vintage-car-museum',
    tagline: 'Asia\'s Largest Working Collection of Classic Rolls-Royces and Bentleys',
    shortDescription: 'World-class open-air museum in Kathwada exhibiting over 115 immaculate vintage automobiles from Rolls-Royce, Bentley, Maybach, and Cadillac.',
    description: 'Auto World Vintage Car Museum, located on the lush Dastan estate in Kathwada on the outskirts of Ahmedabad, is one of the largest and most prestigious private collections of vintage vehicles in Asia. Developed over decades by avid automobile connoisseur Pranlal Bhogilal, every single vehicle in this 115+ car museum is maintained in immaculate, running road condition.',
    detailedDescription: 'The museum spans open-air covered pavilions showcasing legendary coach-built automobiles: 1906 Minerva, custom coach-built Rolls-Royces with wooden shooting-brake bodies, 1937 Mercedes-Benz, Cadillacs, Auburns, Packards, and Lancias. Visitors can marvel at royal limousines once owned by Indian Maharajas and even book a paid ride in selected vintage classics around the estate.',
    category: 'Museums',
    categorySlug: 'museums',
    region: 'Central Gujarat',
    location: { district: 'Ahmedabad', state: 'Gujarat', latitude: 23.0319, longitude: 72.6869 },
    historyOrGeography: 'Founded by Pranlal Bhogilal, recognized by the Guinness Book of World Records for his private vintage automobile collection.',
    bestTimeToVisit: 'October to March (Comfortable outdoor weather for strolling through pavilions)',
    mainAttractions: [
      'Over 115 immaculate vintage cars including Rolls-Royce, Bentley, and Maybach',
      'Custom coach-built royal cars with silver fittings and mother-of-pearl dials',
      'Vintage motorcycles, horse carriages, and ceremonial railway saloons',
      'Opportunity to take a paid driving ride in a classic vintage automobile'
    ],
    suggestedActivities: [
      'Admiring rare coach-built automotive design of the 1920s and 1930s',
      'Booking a classic vintage car ride around the tree-lined Dastan estate',
      'Tasting traditional Gujarati thali at the vintage-themed estate restaurant',
      'Automotive photography of gleaming chrome grills and hood ornaments'
    ],
    nearbyDestinations: ['Calico Museum', 'Historic Ahmedabad', 'Akshardham Gandhinagar', 'Adalaj Stepwell'],
    images: getDbImages('auto-world-vintage-car-museum'),
    featured: false,
    rating: 4.7,
    entryFee: '₹100 per person; ₹100 for camera permit; vintage car ride ₹500-₹1000',
    timings: '8:00 AM - 9:00 PM (Daily)'
  }
];
