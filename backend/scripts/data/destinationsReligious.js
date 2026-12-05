const { getDbImages } = require('./destinationImagesMap');

module.exports = [
  {
    name: 'Somnath Jyotirlinga Temple',
    slug: 'somnath-temple',
    tagline: 'The First Among the Twelve Sacred Jyotirlingas of Lord Shiva',
    shortDescription: 'The Shrine Eternal of Sanatana Dharma, standing majestically on the Saurashtra coast where three holy rivers meet the Arabian Sea.',
    description: 'Somnath Temple is revered as the first of the twelve sacred Jyotirlinga shrines of Lord Shiva. Located at Prabhas Patan near Veraval, the temple stands where the mythical rivers Saraswati, Hiran, and Kapila converge before flowing into the Arabian Sea. It is known as the "Shrine Eternal" for its resilient spirit across millennia of history.',
    detailedDescription: 'Rebuilt in the grand Kailash Mahameru architectural style of Chaulukya heritage, the temple features a towering 50-meter Shikhara, gold-plated kalash, and an expansive ocean-facing parikrama. A historic arrow pillar (Baan Stambh) stands on the sea wall, recording that an unobstructed water path stretches from this exact spot all the way to Antarctica.',
    category: 'Religious Sites',
    categorySlug: 'religious-sites',
    region: 'Saurashtra',
    location: { district: 'Gir Somnath', state: 'Gujarat', latitude: 20.888, longitude: 70.401 },
    historyOrGeography: 'Mentioned in the Rigveda and Mahabharata; reconstructed seven times across history, latest inauguration by India\'s first President Dr. Rajendra Prasad in May 1951.',
    bestTimeToVisit: 'October to March (Pleasant winter breeze and evening ceremonies)',
    mainAttractions: [
      'Gold-plated sanctum sanctorum housing the sacred Jyotirlinga',
      'Oceanfront Baan Stambh (Arrow Pillar) marking uninterrupted sea route to Antarctica',
      'Evening Sound & Light show (Jay Somnath) narrated by Amitabh Bachchan',
      'Triveni Sangam holy river confluence and beach promenade'
    ],
    suggestedActivities: [
      'Attending the evening Maha Aarti with crashing ocean waves',
      'Watching the evening multi-media light and sound projection show',
      'Holy dip and meditation at the Triveni Sangam confluence',
      'Visiting nearby Bhalka Tirth and Gita Mandir'
    ],
    nearbyDestinations: ['Bhalka Tirth', 'Somnath Beach', 'Gir National Park', 'Diu Coast'],
    images: getDbImages('somnath-temple'),
    featured: true,
    rating: 4.9,
    entryFee: 'Free entry (VIP Darshan: ₹200)',
    timings: '6:00 AM - 9:30 PM (Aarti: 7:00 AM, 12:00 PM, 7:00 PM)'
  },
  {
    name: 'Dwarkadhish Temple (Jagat Mandir)',
    slug: 'dwarkadhish-temple',
    tagline: 'Holy Char Dham Coastal Sanctuary of Lord Krishna',
    shortDescription: 'One of the four supreme Char Dham pilgrimage destinations in Hinduism, featuring a 5-storey sandstone spire rising over the Gomti River.',
    description: 'Dwarkadhish Temple, affectionately known as Jagat Mandir (Universal Shrine), is the golden kingdom of Lord Krishna. Situated along the westernmost tip of Saurashtra where the Gomti River meets the Arabian Sea, this sacred Char Dham center features a 78-meter high shikhara supported by 72 exquisitely carved sandstone pillars.',
    detailedDescription: 'The sanctum houses a magnificent black marble idol of Lord Krishna in his four-armed Chaturbhuj royal Vishnu form. A world-famous ritual is the Dhwajarohan, where a giant 52-yard triangular silk flag displaying the sun and moon is ceremonially hoisted five times daily by the hereditary Gugali Brahmins.',
    category: 'Religious Sites',
    categorySlug: 'religious-sites',
    region: 'Saurashtra',
    location: { district: 'Devbhumi Dwarka', state: 'Gujarat', latitude: 22.2376, longitude: 68.9678 },
    historyOrGeography: 'Originally founded over 2,200 years ago by Lord Krishna\'s great-grandson Vajranabha; existing temple expanded in the 16th century in Chalukya architecture.',
    bestTimeToVisit: 'September to March (Janmashtami in August/September celebrated with unmatched fervor)',
    mainAttractions: [
      'Ceremonial 52-yard flag changing ritual (Dhwajarohan) conducted 5 times daily',
      'Gomti Ghat and the scenic Sudama Setu suspension bridge',
      'Moksha Dwar (Salvation Gate) and Swarga Dwar (Heaven Gate) stone portals',
      'Chaurasi (84) steps descending to the holy Gomti River'
    ],
    suggestedActivities: [
      'Experiencing morning and evening Mangala Aarti at Jagat Mandir',
      'Crossing Sudama Setu to view the sunset over the Arabian Sea',
      'Taking a ferry boat ride to sacred Bet Dwarka Island',
      'Shopping for authentic Dwarka yellow clay (Gopi Chandan) and brass idols'
    ],
    nearbyDestinations: ['Bet Dwarka Island', 'Nageshwar Jyotirlinga', 'Shivrajpur Beach', 'Rukmini Devi Temple'],
    images: getDbImages('dwarkadhish-temple'),
    featured: true,
    rating: 4.9,
    entryFee: 'Free entry (Special pooja receipts available at trust counter)',
    timings: '6:30 AM - 1:00 PM, 5:00 PM - 9:30 PM'
  },
  {
    name: 'Ambaji Temple & Gabbar Hill',
    slug: 'ambaji-temple',
    tagline: 'Supreme Shakti Peetha in the Aravalli Hills Dedicated to Goddess Amba',
    shortDescription: 'Major national Shakti Peetha where Goddess Amba is worshipped through the holy Visa Yantra without any physical anthropomorphic idol.',
    description: 'Ambaji Temple is one of the 51 sacred Shakti Peethas, located in the Arasur hills of the Aravalli range. In ancient Puranic tradition, the heart of Goddess Sati is believed to have fallen here. Uniquely, the temple contains no physical idol of the Goddess; instead, the inner sanctum is consecrated with the sacred gold-plated Visa Yantra, decorated with silver ornaments.',
    detailedDescription: 'Nearby rises Gabbar Hill, the original seat of Goddess Amba, accessible via a modern scenic passenger ropeway or by climbing 999 stone steps. Atop Gabbar Hill, pilgrims view the Akhand Jyot (eternal flame) and 51 miniature replicas of all Shakti Peethas located throughout the Indian subcontinent.',
    category: 'Religious Sites',
    categorySlug: 'religious-sites',
    region: 'North Gujarat',
    location: { district: 'Banaskantha', state: 'Gujarat', latitude: 24.3333, longitude: 72.85 },
    historyOrGeography: 'Ancient Vedic pilgrimage mentioned in the Devi Bhagavata Purana and Tantra Chudamani, situated on the origin stream of the Saraswati River in the Aravallis.',
    bestTimeToVisit: 'Year-round, especially September (Bhadarvi Poonam Mega Fair) to March',
    mainAttractions: [
      'Garbhagriha holding the holy Visa Yantra and Akhand Jyot',
      'Gabbar Hill passenger ropeway with views of the Aravalli mountains',
      'Replica shrines of all 51 sacred Shakti Peethas around Gabbar parikrama',
      'Grand marble temple architecture with gold-plated Kalash'
    ],
    suggestedActivities: [
      'Ropeway ride to the sacred summit of Gabbar Hill',
      'Offering prayers during the evening Aarti at Ambaji',
      'Exploring the 51 Shakti Peeth Parikrama path',
      'Visiting the 11th-century marble Kumbhariya Jain temples nearby'
    ],
    nearbyDestinations: ['Kumbhariya Jain Temples', 'Jessore Sloth Bear Sanctuary', 'Mount Abu', 'Balaram Palace'],
    images: getDbImages('ambaji-temple'),
    featured: true,
    rating: 4.8,
    entryFee: 'Free (Ropeway: ₹125 round trip)',
    timings: '7:00 AM - 11:30 AM, 12:30 PM - 4:30 PM, 6:30 PM - 9:00 PM'
  },
  {
    name: 'Palitana Shatrunjaya Temples',
    slug: 'palitana-temples',
    tagline: 'World\'s Only Sacred Mountain Sanctified by 860 White Marble Jain Temples',
    shortDescription: 'The holiest pilgrimage hill of Jainism, where generations of devotees carved an ethereal city of white marble shrines atop Shatrunjaya.',
    description: 'Palitana is an awe-inspiring sacred mountain crowned with over 860 exquisite white marble temples on Shatrunjaya Hill. Revered as the supreme tirtha of Svetambara Jainism, it is believed that 23 of the 24 Jain Tirthankaras, including Lord Adinath (Rishabhanatha), sanctified this mountain through meditation and attainment of Moksha.',
    detailedDescription: 'Pilgrims ascend approximately 3,750 stone steps up the hill in early morning silence. At the summit, the temples are organized into fortified enclosures called tuks. The main temple of Lord Adinath features magnificent marble carving, jewel-encrusted idols, and geometric ceiling domes that rival Mount Abu\'s Dilwara temples in craftsmanship.',
    category: 'Religious Sites',
    categorySlug: 'religious-sites',
    region: 'Saurashtra',
    location: { district: 'Bhavnagar', state: 'Gujarat', latitude: 21.5234, longitude: 71.829 },
    historyOrGeography: 'Constructed across nine centuries from the 11th century onward on Shatrunjaya Hill overlooking the Shetrunji River.',
    bestTimeToVisit: 'November to March (Cool morning climbs; closed during monsoon)',
    mainAttractions: [
      'Adinath Chaumukha Temple with marble carved ceilings and jeweled icons',
      'Chaumukha temple cluster with 360-degree hilltop panoramas',
      'Angar Pir shrine symbolizing communal religious harmony on the mountain',
      'Historic Shetrunji River view from the mountain ramparts'
    ],
    suggestedActivities: [
      'Spiritual morning ascent of 3,750 steps before sunrise',
      'Studying 11th to 16th-century Jain marble relief architecture',
      'Meditation in the peaceful marble tuks of the summit',
      'Visiting the Palitana museum at the base of the hill'
    ],
    nearbyDestinations: ['Velavadar Blackbuck Park', 'Bhavnagar Heritage City', 'Sihor Caves', 'Gopnath Beach'],
    images: getDbImages('palitana-temples'),
    featured: true,
    rating: 4.9,
    entryFee: 'Free (Doli / chair-lift services available for seniors)',
    timings: '6:30 AM - 5:30 PM (No overnight stays permitted on the hill)'
  },
  {
    name: 'Nageshwar Jyotirlinga',
    slug: 'nageshwar-jyotirlinga',
    tagline: 'Divine Shiva Shrine Safeguarding Against All Poisons and Sorrows',
    shortDescription: 'One of the twelve sacred Jyotirlinga temples, famous for an underground sanctum and an 82-foot seated statue of Lord Shiva.',
    description: 'Nageshwar Jyotirlinga is an ancient temple of Lord Shiva situated along the Saurashtra coast between Dwarka and Bet Dwarka. Mentioned in the Shiva Purana as Darukavana, the shrine signifies the Lord of Serpents who provides complete immunity from all worldly poisons, fears, and negative energies.',
    detailedDescription: 'The centerpiece of the complex is a magnificent 82-foot high seated statue of Lord Shiva in meditation that can be seen from miles across the open coastal scrub. The Jyotirlinga itself is uniquely placed underground in a south-facing sanctum with a tri-mukhi rudraksha emblem and brass cobra encasement.',
    category: 'Religious Sites',
    categorySlug: 'religious-sites',
    region: 'Saurashtra',
    location: { district: 'Devbhumi Dwarka', state: 'Gujarat', latitude: 22.335, longitude: 69.052 },
    historyOrGeography: 'Ancient Puranic origin linked to the demoness Daruka and devotee Supriya in the mythical Darukavana forest on the Saurashtra coast.',
    bestTimeToVisit: 'October to March (Special: Mahashivratri celebrations in February/March)',
    mainAttractions: [
      'Underground Garbhagriha housing the sacred south-facing Jyotirlinga',
      'Towering 82-foot high seated statue of Lord Shiva in meditation',
      'Sacred Gopi Talav pond with holy yellow soil (Gopi Chandan) nearby',
      'Serene surrounding open landscaped gardens and prayer halls'
    ],
    suggestedActivities: [
      'Offering traditional Abhishek puja directly in the inner sanctum',
      'Photographing the colossal 82-foot Shiva statue against blue coastal skies',
      'Visiting the sacred yellow clay beds of nearby Gopi Talav',
      'Meditation inside the calm temple sabha mandap'
    ],
    nearbyDestinations: ['Dwarkadhish Temple', 'Bet Dwarka Island', 'Shivrajpur Blue Flag Beach', 'Rukmini Temple'],
    images: getDbImages('nageshwar-jyotirlinga'),
    featured: false,
    rating: 4.8,
    entryFee: 'Free (Abhishek receipts available at trust desk)',
    timings: '6:00 AM - 12:30 PM, 5:00 PM - 9:30 PM'
  },
  {
    name: 'Akshardham Temple',
    slug: 'akshardham-gandhinagar',
    tagline: 'Monumental Pink Sandstone Sansthan Dedicated to Bhagwan Swaminarayan',
    shortDescription: 'Sprawling 23-acre cultural complex carved from 6,000 tonnes of pink sandstone without steel, featuring multimedia exhibition halls.',
    description: 'Swaminarayan Akshardham in Gandhinagar is a monumental spiritual and cultural complex built from pink Rajasthani Bansipaharpur sandstone. Dedicated to Bhagwan Swaminarayan, the central monument measures 108 feet high, 240 feet long, and 131 feet wide, supported by 97 sculpted pillars and 264 decorative figures.',
    detailedDescription: 'The complex features interactive multimedia exhibition halls with animatronic shows on Indian moral wisdom, the Sahajanand Van landscaped herbal meditation gardens, and the evening Sat-Chit-Anand water show incorporating fire, water jets, lasers, and multi-track sound effects.',
    category: 'Religious Sites',
    categorySlug: 'religious-sites',
    region: 'Central Gujarat',
    location: { district: 'Gandhinagar', state: 'Gujarat', latitude: 23.2307, longitude: 72.6738 },
    historyOrGeography: 'Inaugurated on 30 October 1992 by Pramukh Swami Maharaj of BAPS Swaminarayan Sanstha in Gujarat\'s planned capital city Gandhinagar.',
    bestTimeToVisit: 'Year-round, best from October to March (Comfortable evenings for water show)',
    mainAttractions: [
      '7-foot high gold-leafed Murti of Bhagwan Swaminarayan in the sanctum',
      'Sat-Chit-Anand water laser projection show at dusk',
      'Exhibition halls with animatronics depicting the Upanishads and Panchatantra',
      'Sahajanand Van herbal gardens with quiet fountains and stepways'
    ],
    suggestedActivities: [
      'Viewing the 45-minute evening musical water and laser show',
      'Exploring the Vedic cultural and spiritual animatronics exhibitions',
      'Strolling along the tranquil herbal gardens and reflecting pools',
      'Savoring vegetarian delicacies at the Premvati food court'
    ],
    nearbyDestinations: ['Indroda Dinosaur & Fossil Park', 'Mahatma Mandir', 'Adalaj Stepwell', 'Sabarmati Riverfront'],
    images: getDbImages('akshardham-gandhinagar'),
    featured: false,
    rating: 4.8,
    entryFee: 'Free entry to monument and gardens (Exhibitions & Water Show: nominal fee)',
    timings: '9:30 AM - 7:30 PM (Closed Mondays)'
  },
  {
    name: 'Dakor Ranchhodraiji Temple',
    slug: 'dakor-ranchhodraiji',
    tagline: 'Famed Pilgrimage of Lord Krishna as Ranchhodrai on Gomti Lake',
    shortDescription: 'Centuries-old Vaishnavite pilgrimage temple honoring Lord Krishna, celebrated for the devotee Bodana legend and delicious Dakor Gota.',
    description: 'Dakor is one of the most beloved Krishna pilgrimage centers in Gujarat. Located on the banks of Gomti Lake in Kheda, the grand temple houses the black stone idol of Lord Krishna as Ranchhodrai. Legend narrates that an ardent devotee named Bodana walked from Dakor to Dwarka every year carrying a basil plant, until Lord Krishna, moved by his devotion, journeyed with him to Dakor.',
    detailedDescription: 'The temple, constructed in the late 18th century in Maratha-Gujarati fusion style, features an intricately carved 27-meter shikhara, silver doorways, painted ceilings, and a marble courtyard. Devotees also relish Dakor\'s culinary signature—crisp, spiced Dakor Gota (fenugreek gram flour fritters).',
    category: 'Religious Sites',
    categorySlug: 'religious-sites',
    region: 'Central Gujarat',
    location: { district: 'Kheda', state: 'Gujarat', latitude: 22.756, longitude: 73.15 },
    historyOrGeography: 'Built in 1772 CE by Gopalrao Jagannath Tambwekar, a wealthy banker and Peshwa court noble, on the shores of Gomti Lake.',
    bestTimeToVisit: 'October to March (Special: Sharad Purnima and Janmashtami festivities)',
    mainAttractions: [
      'Black stone Chaturbhuj deity of Lord Ranchhodraiji adorned in gold and silk',
      'Gomti Lake with stone bathing ghats and feeding sacred fish',
      '27-meter carved shikhara with gold kalash and ornate silver doors',
      'Traditional Dakor Gota confectioners lining the temple bazaar'
    ],
    suggestedActivities: [
      'Attending the early morning Mangala Aarti',
      'Feeding puffed rice to fish in Gomti Lake',
      'Tasting piping hot authentic Dakor Gota with sweet curds',
      'Visiting the historic Bodana temple on the lake bank'
    ],
    nearbyDestinations: ['Galteshwar Shiva Temple', 'Champaner-Pavagadh', 'Vadodara Heritage', 'Ahmedabad'],
    images: getDbImages('dakor-ranchhodraiji'),
    featured: false,
    rating: 4.7,
    entryFee: 'Free entry',
    timings: '6:00 AM - 12:00 PM, 4:00 PM - 8:00 PM (Daily)'
  },
  {
    name: 'Shamlaji Temple',
    slug: 'shamlaji-temple',
    tagline: 'Ancient 11th-Century Vishnu Temple on the Banks of the Meshwo River',
    shortDescription: 'Solanki-era sandstone temple dedicated to Lord Vishnu as Gadadhar, famed for high-relief elephant friezes and the Kartik Purnima fair.',
    description: 'Shamlaji, situated on the banks of the Meshwo River near the Rajasthan border, is one of the most prominent Vaishnavite pilgrimage shrines in North Gujarat. The temple is dedicated to Lord Vishnu in the form of Shamlaji or Gadadhar (bearer of the mace), crafted from fine dark stone and revered by both Hindu pilgrims and Garasia tribal devotees.',
    detailedDescription: 'Built in Chaulukya style with white sandstone, the exterior plinth is celebrated for its deep friezes of hundreds of elephants (gajathara), musicians, mythological battles from the Puranas, and decorative pillars. The annual Kartik Purnima fair attracts hundreds of thousands of tribal and rural pilgrims in colorful traditional attire.',
    category: 'Religious Sites',
    categorySlug: 'religious-sites',
    region: 'North Gujarat',
    location: { district: 'Aravalli', state: 'Gujarat', latitude: 23.6833, longitude: 73.3833 },
    historyOrGeography: 'Origins date to the 6th century CE (Maitraka period); present grand temple rebuilt in the 11th century Solanki era along the Meshwo River valley.',
    bestTimeToVisit: 'October to March (Special: Kartik Purnima mela in November)',
    mainAttractions: [
      'Black stone four-armed idol of Lord Vishnu as Gadadhar',
      'Exquisite elephant and mythological narrative stone friezes on outer plinth',
      'Meshwo River bathing ghats and peaceful river valley setting',
      'Devni Mori Buddhist archaeological excavation site nearby'
    ],
    suggestedActivities: [
      'Studying 11th-century stone carvings of musicians and elephants',
      'Experiencing the vibrant 3-week Kartik Purnima tribal fair',
      'Visiting the nearby Devni Mori Buddhist stupa ruins',
      'Exploring scenic riverside walks along the Meshwo River'
    ],
    nearbyDestinations: ['Devni Mori Buddhist Site', 'Polo Forest', 'Idar Fort', 'Himmatnagar'],
    images: getDbImages('shamlaji-temple'),
    featured: false,
    rating: 4.7,
    entryFee: 'Free entry',
    timings: '6:00 AM - 12:30 PM, 2:00 PM - 8:30 PM (Daily)'
  }
];
