const { CATEGORY_HERO_MAP } = require('./destinationImagesMap');

module.exports = [
  {
    name: 'Heritage Sites',
    slug: 'heritage-sites',
    tagline: 'Imperial Stepwells, Sultanate Forts & Royal Palaces',
    description: 'Journey through Gujarat’s monumental architectural legacy spanning 11th-century Solanki subterranean inverted stepwells, Maru-Gurjara stone carvings, medieval Islamic Sultanate citadels, and grand royal palaces.',
    heroImage: CATEGORY_HERO_MAP['heritage-sites'],
    icon: '🏛️',
    displayOrder: 1
  },
  {
    name: 'Religious Sites',
    slug: 'religious-sites',
    tagline: 'Sacred Jyotirlingas, Holy Dhams & Mountain Shrines',
    description: 'Immerse in Gujarat’s revered spiritual sanctums: the Char Dham coastal realm of Lord Krishna at Dwarka, Somnath the first Jyotirlinga of Lord Shiva, sacred Shatrunjaya hill with 860 white marble Jain temples, and ancient Shakti Peethas.',
    heroImage: CATEGORY_HERO_MAP['religious-sites'],
    icon: '🛕',
    displayOrder: 2
  },
  {
    name: 'Flora & Fauna',
    slug: 'flora-fauna',
    tagline: 'Wild Asiatic Lions, Golden Savannahs & Marine Reefs',
    description: 'Explore the singular wilderness of Western India: the sole wild home of the Asiatic Lion in Gir, golden grasslands with leaping Blackbucks in Velavadar, tropical bamboo canopies in Vansda, and low-tide marine national coral walks.',
    heroImage: CATEGORY_HERO_MAP['flora-fauna'],
    icon: '🦁',
    displayOrder: 3
  },
  {
    name: 'Beaches',
    slug: 'beaches',
    tagline: 'Blue Flag Turquoise Waters, Golden Sands & Coastal Dunes',
    description: 'Bask along Gujarat’s 1,600 km maritime frontier: pristine Blue Flag Shivrajpur waters, wind-swept golden dunes of Mandvi, dramatic black sands of Dumas, and coconut-fringed coastal highways of Madhavpur.',
    heroImage: CATEGORY_HERO_MAP['beaches'],
    icon: '🏖️',
    displayOrder: 4
  },
  {
    name: 'Sanctuaries',
    slug: 'sanctuaries',
    tagline: 'Vast Salt Mudflats, Endangered Wildlife & Avian Paradises',
    description: 'Discover protected wilderness reserves conserving rare biodiversity: the endangered Indian Wild Ass on cracked salt mudflats of the Little Rann, Flamingo City nesting colonies, sloth bear mountain preserves, and coastal bustard sanctuaries.',
    heroImage: CATEGORY_HERO_MAP['sanctuaries'],
    icon: '🦩',
    displayOrder: 5
  },
  {
    name: 'Weekend Getaways',
    slug: 'weekend-getaways',
    tagline: 'Mist-Veiled Mountain Hills, Forest Waterfalls & Colossi',
    description: 'Unwind at picturesque escapes: Gujarat’s serene hill station Saputara in the Sahyadris, the world’s tallest monument Statue of Unity, ancient ruined temples along crystal streams in Polo Forest, and roaring forest waterfalls.',
    heroImage: CATEGORY_HERO_MAP['weekend-getaways'],
    icon: '🌄',
    displayOrder: 6
  },
  {
    name: 'Museums',
    slug: 'museums',
    tagline: 'Five Centuries of Textiles, Royal Fine Arts & Vintage Cars',
    description: 'Celebrate Gujarat’s cultural memory: world-renowned master collections of Indian textiles at Calico, original Raja Ravi Varma royal canvas galleries in Baroda, historic Gandhi memorials, and private vintage automobile fleets.',
    heroImage: CATEGORY_HERO_MAP['museums'],
    icon: '🏺',
    displayOrder: 7
  },
  {
    name: 'Wellness Tourism',
    slug: 'wellness-tourism',
    tagline: 'Thermal Natural Springs, Vipassana Havens & Naturopathy',
    description: 'Rejuvenate body, mind, and spirit across Gujarat’s holistic sanctuaries: natural geothermal sulfur hot springs, tranquil silent Vipassana meditation retreats, coastal Ayurveda groves, and holy banyan island sanctuaries.',
    heroImage: CATEGORY_HERO_MAP['wellness-tourism'],
    icon: '🌿',
    displayOrder: 8
  },
  {
    name: 'Indus Valley Civilization',
    slug: 'indus-valley-civilization',
    tagline: '4,500-Year-Old Bronze Age Metropolises & Maritime Dockyards',
    description: 'Step into the dawn of urban civilization: UNESCO World Heritage stone citadel and rock-cut reservoirs of Dholavira, the world’s oldest engineered tidal dockyard at Lothal, and fortified Bronze Age trading ports across Kutch and Saurashtra.',
    heroImage: CATEGORY_HERO_MAP['indus-valley-civilization'],
    icon: '🧱',
    displayOrder: 9
  }
];
