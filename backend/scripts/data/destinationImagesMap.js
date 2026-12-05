// Canonical 72-destination + 9-category verified asset mapping derived from F:\Tour\Picture\
// Every entry points to a URL-safe normalized copy inside frontend/public/assets/destinations/

const PLACEHOLDER_IMAGE = '/assets/destinations/placeholder.svg';

const DESTINATION_IMAGE_ENTRIES = [
  // 1. Heritage Sites (8 destinations, 9 photos)
  {
    slug: 'rani-ki-vav',
    name: "Rani ki Vav (Queen's Stepwell)",
    aliases: ['Rani ki Vav', 'Rani Ki Vav'],
    category: 'Heritage Sites',
    sourceFile: 'Rani Ki Vav, Gujarat.jpg',
    targetFile: 'rani-ki-vav.jpg',
    images: [
      {
        targetFile: 'rani-ki-vav.jpg',
        url: '/assets/destinations/rani-ki-vav.jpg',
        caption: 'Intricate subterranean Maru-Gurjara carved pavilions of Rani ki Vav in Patan, Gujarat',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'modhera-sun-temple',
    name: 'Modhera Sun Temple',
    aliases: [],
    category: 'Heritage Sites',
    sourceFile: 'Modhera Sun Temple.jpg',
    targetFile: 'modhera-sun-temple.jpg',
    images: [
      {
        targetFile: 'modhera-sun-temple.jpg',
        url: '/assets/destinations/modhera-sun-temple.jpg',
        caption: 'The geometric Surya Kund stepped tank and carved sandstone halls of Modhera Sun Temple',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'champaner-pavagadh',
    name: 'Champaner-Pavagadh Archaeological Park',
    aliases: ['Champaner-Pavagadh'],
    category: 'Heritage Sites',
    sourceFile: 'Champaner-Pavagadh Archaeological Park.jpg',
    targetFile: 'champaner-pavagadh.jpg',
    images: [
      {
        targetFile: 'champaner-pavagadh.jpg',
        url: '/assets/destinations/champaner-pavagadh.jpg',
        caption: 'Twin minarets and carved stone facade of Jami Masjid at Champaner-Pavagadh UNESCO Park',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'historic-city-of-ahmedabad',
    name: 'Historic City of Ahmedabad',
    aliases: ['Ahmedabad', 'Old Ahmedabad'],
    category: 'Heritage Sites',
    sourceFile: 'Historic City of Ahmedabad.jpg',
    targetFile: 'historic-city-of-ahmedabad.jpg',
    images: [
      {
        targetFile: 'historic-city-of-ahmedabad.jpg',
        url: '/assets/destinations/historic-city-of-ahmedabad.jpg',
        caption: 'Historic carved sandstone colonnades in the UNESCO World Heritage City of Ahmedabad',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'uparkot-fort',
    name: 'Uparkot Fort',
    aliases: [],
    category: 'Heritage Sites',
    sourceFile: 'Uparkot Fort.jpg',
    targetFile: 'uparkot-fort.jpg',
    images: [
      {
        targetFile: 'uparkot-fort.jpg',
        url: '/assets/destinations/uparkot-fort.jpg',
        caption: 'Ancient stone bastions and massive fortified walls of Uparkot Fort in Junagadh',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'lakhota-palace',
    name: 'Lakhota Palace & Museum',
    aliases: ['Lakhota Palace and Museum'],
    category: 'Heritage Sites',
    sourceFile: 'Lakhota Palace and Museum.jpg',
    targetFile: 'lakhota-palace.jpg',
    images: [
      {
        targetFile: 'lakhota-palace.jpg',
        url: '/assets/destinations/lakhota-palace.jpg',
        caption: 'Aerial view of the circular Lakhota Palace fortress in the center of Lakhota Lake, Jamnagar',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'vijay-vilas-palace',
    name: 'Vijay Vilas Palace',
    aliases: [],
    category: 'Heritage Sites',
    sourceFile: 'Vijay Vilas Palace.jpg',
    targetFile: 'vijay-vilas-palace.jpg',
    images: [
      {
        targetFile: 'vijay-vilas-palace.jpg',
        url: '/assets/destinations/vijay-vilas-palace.jpg',
        caption: 'Red sandstone chhatris, domes, and royal facade of Vijay Vilas Palace in Mandvi',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'prag-mahal-aina-mahal',
    name: 'Prag Mahal & Aina Mahal',
    aliases: ['Prag Mahal', 'Aina Mahal'],
    category: 'Heritage Sites',
    sourceFile: 'Prag Mahal.jpg',
    targetFile: 'prag-mahal.jpg',
    images: [
      {
        targetFile: 'prag-mahal.jpg',
        url: '/assets/destinations/prag-mahal.jpg',
        caption: 'Italian Gothic clock tower and sandstone arches of Prag Mahal Palace in Bhuj',
        isPrimary: true
      },
      {
        sourceFile: 'Aina Mahal.jpg',
        targetFile: 'aina-mahal.jpg',
        url: '/assets/destinations/aina-mahal.jpg',
        caption: 'Mirror-lined royal hall and Venetian chandeliers inside Aina Mahal Palace, Bhuj',
        isPrimary: false
      }
    ]
  },

  // 2. Religious Sites (8 destinations, 8 photos)
  {
    slug: 'somnath-temple',
    name: 'Somnath Jyotirlinga Temple',
    aliases: ['Somnath Temple', 'Somnath'],
    category: 'Religious Sites',
    sourceFile: 'Somnath Jyotirlinga Temple.jpg',
    targetFile: 'somnath-temple.jpg',
    images: [
      {
        targetFile: 'somnath-temple.jpg',
        url: '/assets/destinations/somnath-temple.jpg',
        caption: 'Kailash Mahameru Prasad sandstone shikhara of Somnath Jyotirlinga overlooking the Arabian Sea',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'dwarkadhish-temple',
    name: 'Dwarkadhish Temple (Jagat Mandir)',
    aliases: ['Dwarkadhish Temple', 'Dwarka'],
    category: 'Religious Sites',
    sourceFile: 'Dwarkadhish Temple.jpg',
    targetFile: 'dwarkadhish-temple.jpg',
    images: [
      {
        targetFile: 'dwarkadhish-temple.jpg',
        url: '/assets/destinations/dwarkadhish-temple.jpg',
        caption: 'Five-storied carved limestone shikhara and sacred Dhwaja of Dwarkadhish Jagat Mandir',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'ambaji-temple',
    name: 'Ambaji Temple & Gabbar Hill',
    aliases: ['Ambaji Temple'],
    category: 'Religious Sites',
    sourceFile: 'Ambaji Temple & Gabbar Hill.jpg',
    targetFile: 'ambaji-temple.jpg',
    images: [
      {
        targetFile: 'ambaji-temple.jpg',
        url: '/assets/destinations/ambaji-temple.jpg',
        caption: 'Aerial view of sacred Gabbar Hill shrine surrounded by Aravalli forests near Ambaji',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'palitana-temples',
    name: 'Palitana Shatrunjaya Temples',
    aliases: ['Palitana Temples'],
    category: 'Religious Sites',
    sourceFile: 'Palitana Shatrunjaya Temples.jpg',
    targetFile: 'palitana-temples.jpg',
    images: [
      {
        targetFile: 'palitana-temples.jpg',
        url: '/assets/destinations/palitana-temples.jpg',
        caption: 'Cluster of hundreds of sculpted Jain temples crowning Shatrunjaya Hill in Palitana',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'nageshwar-jyotirlinga',
    name: 'Nageshwar Jyotirlinga',
    aliases: ['Nageshwar Temple'],
    category: 'Religious Sites',
    sourceFile: 'Nageshwar Jyotirlinga.jpg',
    targetFile: 'nageshwar-jyotirlinga.jpg',
    images: [
      {
        targetFile: 'nageshwar-jyotirlinga.jpg',
        url: '/assets/destinations/nageshwar-jyotirlinga.jpg',
        caption: 'Aerial view of Nageshwar Jyotirlinga Temple across the Okhamandal plain near Dwarka',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'akshardham-gandhinagar',
    name: 'Akshardham Temple',
    aliases: ['Akshardham Temple Gandhinagar', 'Akshardham Gandhinagar'],
    category: 'Religious Sites',
    sourceFile: 'Akshardham Temple.jpg',
    targetFile: 'akshardham-gandhinagar.jpg',
    images: [
      {
        targetFile: 'akshardham-gandhinagar.jpg',
        url: '/assets/destinations/akshardham-gandhinagar.jpg',
        caption: 'Pink sandstone Swaminarayan Akshardham monument and central fountain promenade in Gandhinagar',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'dakor-ranchhodraiji',
    name: 'Dakor Ranchhodraiji Temple',
    aliases: ['Dakor Temple'],
    category: 'Religious Sites',
    sourceFile: 'Dakor Ranchhodraiji Temple.jpg',
    targetFile: 'dakor-ranchhodraiji.jpg',
    images: [
      {
        targetFile: 'dakor-ranchhodraiji.jpg',
        url: '/assets/destinations/dakor-ranchhodraiji.jpg',
        caption: 'White domes and golden spires of Shri Ranchhodraiji Maharaj Temple in Dakor',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'shamlaji-temple',
    name: 'Shamlaji Temple',
    aliases: [],
    category: 'Religious Sites',
    sourceFile: 'Shamlaji Temple.jpg',
    targetFile: 'shamlaji-temple.jpg',
    images: [
      {
        targetFile: 'shamlaji-temple.jpg',
        url: '/assets/destinations/shamlaji-temple.jpg',
        caption: 'Intricately carved Chaulukya sandstone exterior of Shamlaji Vishnu Temple in Aravalli',
        isPrimary: true
      }
    ]
  },

  // 3. Flora & Fauna (8 destinations, 8 photos)
  {
    slug: 'gir-national-park',
    name: 'Gir National Park',
    aliases: ['Sasan Gir', 'Gir Forest'],
    category: 'Flora & Fauna',
    sourceFile: 'Gir National Park.jpg',
    targetFile: 'gir-national-park.jpg',
    images: [
      {
        targetFile: 'gir-national-park.jpg',
        url: '/assets/destinations/gir-national-park.jpg',
        caption: 'Asiatic lions resting in the dry deciduous woodland of Gir National Park',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'velavadar-blackbuck-national-park',
    name: 'Blackbuck National Park, Velavadar',
    aliases: ['Blackbuck National Park', 'Velavadar'],
    category: 'Flora & Fauna',
    sourceFile: 'Blackbuck National Park, Velavadar.jpg',
    targetFile: 'velavadar-blackbuck-national-park.jpg',
    images: [
      {
        targetFile: 'velavadar-blackbuck-national-park.jpg',
        url: '/assets/destinations/velavadar-blackbuck-national-park.jpg',
        caption: 'Herd of Indian blackbucks across the golden Bhal savannah of Velavadar National Park',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'marine-national-park-jamnagar',
    name: 'Marine National Park, Gulf of Kutch',
    aliases: ['Marine National Park'],
    category: 'Flora & Fauna',
    sourceFile: 'Marine National Park, Gulf of Kutch.jpg',
    targetFile: 'marine-national-park-jamnagar.jpg',
    images: [
      {
        targetFile: 'marine-national-park-jamnagar.jpg',
        url: '/assets/destinations/marine-national-park-jamnagar.jpg',
        caption: 'Living brain coral colonies and reef fauna in the Marine National Park, Gulf of Kutch',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'vansda-national-park',
    name: 'Vansda National Park',
    aliases: [],
    category: 'Flora & Fauna',
    sourceFile: 'Vansda National Park.jpg',
    targetFile: 'vansda-national-park.jpg',
    images: [
      {
        targetFile: 'vansda-national-park.jpg',
        url: '/assets/destinations/vansda-national-park.jpg',
        caption: 'Sunlit dense deciduous forest and bamboo groves inside Vansda National Park',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'thol-lake-bird-sanctuary',
    name: 'Thol Lake Bird Sanctuary',
    aliases: ['Thol Lake'],
    category: 'Flora & Fauna',
    sourceFile: 'Thol Lake Bird Sanctuary.jpg',
    targetFile: 'thol-lake-bird-sanctuary.jpg',
    images: [
      {
        targetFile: 'thol-lake-bird-sanctuary.jpg',
        url: '/assets/destinations/thol-lake-bird-sanctuary.jpg',
        caption: 'Greater flamingos wading at sunrise in the calm wetland waters of Thol Lake Sanctuary',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'khijadiya-bird-sanctuary',
    name: 'Khijadiya Bird Sanctuary',
    aliases: [],
    category: 'Flora & Fauna',
    sourceFile: 'Khijadiya Bird Sanctuary.jpg',
    targetFile: 'khijadiya-bird-sanctuary.jpg',
    images: [
      {
        targetFile: 'khijadiya-bird-sanctuary.jpg',
        url: '/assets/destinations/khijadiya-bird-sanctuary.jpg',
        caption: 'Migratory pink flamingos congregated in Khijadiya Ramsar wetlands near Jamnagar',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'nal-sarovar-bird-sanctuary',
    name: 'Nal Sarovar Bird Sanctuary',
    aliases: ['Nal Sarovar'],
    category: 'Flora & Fauna',
    sourceFile: 'Nal Sarovar Bird Sanctuary.jpg',
    targetFile: 'nal-sarovar-bird-sanctuary.jpg',
    images: [
      {
        targetFile: 'nal-sarovar-bird-sanctuary.jpg',
        url: '/assets/destinations/nal-sarovar-bird-sanctuary.jpg',
        caption: 'Traditional flat-bottom country boats gliding across the reed marshes of Nal Sarovar',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'purna-wildlife-sanctuary',
    name: 'Purna Wildlife Sanctuary',
    aliases: [],
    category: 'Flora & Fauna',
    sourceFile: 'Purna Wildlife Sanctuary.jpg',
    targetFile: 'purna-wildlife-sanctuary.jpg',
    images: [
      {
        targetFile: 'purna-wildlife-sanctuary.jpg',
        url: '/assets/destinations/purna-wildlife-sanctuary.jpg',
        caption: 'Emerald teak and bamboo canopy within Purna Wildlife Sanctuary in the Dang hills',
        isPrimary: true
      }
    ]
  },

  // 4. Beaches (8 destinations, 8 photos)
  {
    slug: 'shivrajpur-beach',
    name: 'Shivrajpur Beach',
    aliases: [],
    category: 'Beaches',
    sourceFile: 'Shivrajpur Beach.jpg',
    targetFile: 'shivrajpur-beach.jpg',
    images: [
      {
        targetFile: 'shivrajpur-beach.jpg',
        url: '/assets/destinations/shivrajpur-beach.jpg',
        caption: 'Aerial crescent shoreline and turquoise waters of Blue Flag certified Shivrajpur Beach',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'mandvi-beach',
    name: 'Mandvi Beach',
    aliases: [],
    category: 'Beaches',
    sourceFile: 'Mandvi Beach.jpg',
    targetFile: 'mandvi-beach.jpg',
    images: [
      {
        targetFile: 'mandvi-beach.jpg',
        url: '/assets/destinations/mandvi-beach.jpg',
        caption: 'Coastal wind turbines stretching along the reflective golden sands of Mandvi Beach, Kutch',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'dumas-beach',
    name: 'Dumas Beach',
    aliases: [],
    category: 'Beaches',
    sourceFile: 'Dumas Beach.jpg',
    targetFile: 'dumas-beach.jpg',
    images: [
      {
        targetFile: 'dumas-beach.jpg',
        url: '/assets/destinations/dumas-beach.jpg',
        caption: 'Golden sunset reflecting across the dark volcanic tidal sands of Dumas Beach, Surat',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'somnath-beach',
    name: 'Somnath Beach',
    aliases: [],
    category: 'Beaches',
    sourceFile: 'Somnath Beach.jpg',
    targetFile: 'somnath-beach.jpg',
    images: [
      {
        targetFile: 'somnath-beach.jpg',
        url: '/assets/destinations/somnath-beach.jpg',
        caption: 'Golden sandy shore and rolling Arabian Sea waves along the Somnath coastline',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'madhavpur-beach',
    name: 'Madhavpur Beach',
    aliases: [],
    category: 'Beaches',
    sourceFile: 'Madhavpur Beach.jpg',
    targetFile: 'madhavpur-beach.jpg',
    images: [
      {
        targetFile: 'madhavpur-beach.jpg',
        url: '/assets/destinations/madhavpur-beach.jpg',
        caption: 'Wide golden sands and coastal pavilions along pristine Madhavpur Beach, Porbandar',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'tithal-beach',
    name: 'Tithal Beach',
    aliases: [],
    category: 'Beaches',
    sourceFile: 'Tithal Beach.jpg',
    targetFile: 'tithal-beach.jpg',
    images: [
      {
        targetFile: 'tithal-beach.jpg',
        url: '/assets/destinations/tithal-beach.jpg',
        caption: 'Warm evening sun setting over dark black sand waves at Tithal Beach, Valsad',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'suvali-beach',
    name: 'Suvali Beach',
    aliases: [],
    category: 'Beaches',
    sourceFile: 'Suvali Beach.jpg',
    targetFile: 'suvali-beach.jpg',
    images: [
      {
        targetFile: 'suvali-beach.jpg',
        url: '/assets/destinations/suvali-beach.jpg',
        caption: 'Black sand shoreline and incoming tide along quiet Suvali Beach near Surat',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'chorwad-beach',
    name: 'Chorwad Beach',
    aliases: [],
    category: 'Beaches',
    sourceFile: 'Chorwad Beach.jpg',
    targetFile: 'chorwad-beach.jpg',
    images: [
      {
        targetFile: 'chorwad-beach.jpg',
        url: '/assets/destinations/chorwad-beach.jpg',
        caption: 'Sculpted rocky shoreline and sparkling coastal waters of Chorwad Beach, Junagadh',
        isPrimary: true
      }
    ]
  },

  // 5. Sanctuaries (8 destinations, 8 photos)
  {
    slug: 'wild-ass-sanctuary-little-rann',
    name: 'Wild Ass Sanctuary, Little Rann of Kutch',
    aliases: ['Wild Ass Sanctuary', 'Little Rann of Kutch'],
    category: 'Sanctuaries',
    sourceFile: 'Wild Ass Sanctuary, Little Rann of Kutch.jpg',
    targetFile: 'wild-ass-sanctuary-little-rann.jpg',
    images: [
      {
        targetFile: 'wild-ass-sanctuary-little-rann.jpg',
        url: '/assets/destinations/wild-ass-sanctuary-little-rann.jpg',
        caption: 'Endangered Indian Wild Ass (Khur/Ghudkhar) herd in the Little Rann of Kutch Sanctuary',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'kutch-desert-wildlife-sanctuary',
    name: 'Kutch Desert Wildlife Sanctuary',
    aliases: ['Great Rann of Kutch', 'Rann of Kutch'],
    category: 'Sanctuaries',
    sourceFile: 'Kutch Desert Wildlife Sanctuary.jpg',
    targetFile: 'kutch-desert-wildlife-sanctuary.jpg',
    images: [
      {
        targetFile: 'kutch-desert-wildlife-sanctuary.jpg',
        url: '/assets/destinations/kutch-desert-wildlife-sanctuary.jpg',
        caption: 'Greater flamingos foraging across saline wetland flats of Kutch Desert Wildlife Sanctuary',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'jessore-sloth-bear-sanctuary',
    name: 'Jessore Sloth Bear Sanctuary',
    aliases: [],
    category: 'Sanctuaries',
    sourceFile: 'Jessore Sloth Bear Sanctuary.jpg',
    targetFile: 'jessore-sloth-bear-sanctuary.jpg',
    images: [
      {
        targetFile: 'jessore-sloth-bear-sanctuary.jpg',
        url: '/assets/destinations/jessore-sloth-bear-sanctuary.jpg',
        caption: 'Indian sloth bear foraging in dry deciduous foothills of Jessore Wildlife Sanctuary',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'shoolpaneshwar-wildlife-sanctuary',
    name: 'Shoolpaneshwar Wildlife Sanctuary',
    aliases: [],
    category: 'Sanctuaries',
    sourceFile: 'Shoolpaneshwar Wildlife Sanctuary.jpg',
    targetFile: 'shoolpaneshwar-wildlife-sanctuary.jpg',
    images: [
      {
        targetFile: 'shoolpaneshwar-wildlife-sanctuary.jpg',
        url: '/assets/destinations/shoolpaneshwar-wildlife-sanctuary.jpg',
        caption: 'Forested Satpura hills and cascading forest waterfall in Shoolpaneshwar Sanctuary',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'barda-wildlife-sanctuary',
    name: 'Barda Wildlife Sanctuary',
    aliases: [],
    category: 'Sanctuaries',
    sourceFile: 'Barda Wildlife Sanctuary.jpg',
    targetFile: 'barda-wildlife-sanctuary.jpg',
    images: [
      {
        targetFile: 'barda-wildlife-sanctuary.jpg',
        url: '/assets/destinations/barda-wildlife-sanctuary.jpg',
        caption: 'Lush green Barda Hills and tranquil forest water reservoir in Porbandar-Jamnagar',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'ratanmahal-sloth-bear-sanctuary',
    name: 'Ratanmahal Sloth Bear Sanctuary',
    aliases: [],
    category: 'Sanctuaries',
    sourceFile: 'Ratanmahal Sloth Bear Sanctuary.jpg',
    targetFile: 'ratanmahal-sloth-bear-sanctuary.jpg',
    images: [
      {
        targetFile: 'ratanmahal-sloth-bear-sanctuary.jpg',
        url: '/assets/destinations/ratanmahal-sloth-bear-sanctuary.jpg',
        caption: 'Sloth bear along woodland trail in Ratanmahal Sloth Bear Sanctuary, Dahod',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'porbandar-bird-sanctuary',
    name: 'Porbandar Bird Sanctuary',
    aliases: [],
    category: 'Sanctuaries',
    sourceFile: 'Porbandar Bird Sanctuary.jpg',
    targetFile: 'porbandar-bird-sanctuary.jpg',
    images: [
      {
        targetFile: 'porbandar-bird-sanctuary.jpg',
        url: '/assets/destinations/porbandar-bird-sanctuary.jpg',
        caption: 'Flock of greater flamingos reflected in the lake at Porbandar Bird Sanctuary',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'gaga-wildlife-sanctuary',
    name: 'Gaga Wildlife Sanctuary',
    aliases: [],
    category: 'Sanctuaries',
    sourceFile: 'Gaga Wildlife Sanctuary.jpg',
    targetFile: 'gaga-wildlife-sanctuary.jpg',
    images: [
      {
        targetFile: 'gaga-wildlife-sanctuary.jpg',
        url: '/assets/destinations/gaga-wildlife-sanctuary.jpg',
        caption: 'Native grassland birds on arid coastal scrubland at Gaga Wildlife Sanctuary, Devbhumi Dwarka',
        isPrimary: true
      }
    ]
  },

  // 6. Weekend Getaways (8 destinations, 8 photos)
  {
    slug: 'saputara-hill-station',
    name: 'Saputara Hill Station',
    aliases: ['Saputara'],
    category: 'Weekend Getaways',
    sourceFile: 'Saputara Hill Station.jpg',
    targetFile: 'saputara-hill-station.jpg',
    images: [
      {
        targetFile: 'saputara-hill-station.jpg',
        url: '/assets/destinations/saputara-hill-station.jpg',
        caption: 'Panoramic plateau view overlooking Saputara Lake in the Dang Sahyadri mountains',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'statue-of-unity',
    name: 'Statue of Unity & Kevadia',
    aliases: ['Statue of Unity'],
    category: 'Weekend Getaways',
    sourceFile: 'Statue of Unity & Kevadia.jpg',
    targetFile: 'statue-of-unity.jpg',
    images: [
      {
        targetFile: 'statue-of-unity.jpg',
        url: '/assets/destinations/statue-of-unity.jpg',
        caption: '182-meter Statue of Unity rising on Sadhu Bet island above the Narmada River at Kevadia',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'polo-forest',
    name: 'Polo Forest',
    aliases: [],
    category: 'Weekend Getaways',
    sourceFile: 'Polo Forest.jpg',
    targetFile: 'polo-forest.jpg',
    images: [
      {
        targetFile: 'polo-forest.jpg',
        url: '/assets/destinations/polo-forest.jpg',
        caption: 'Centuries-old carved sandstone temple ruins surrounded by dense woodlands in Polo Forest',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'wilson-hills',
    name: 'Wilson Hills',
    aliases: [],
    category: 'Weekend Getaways',
    sourceFile: 'Wilson Hills.jpg',
    targetFile: 'wilson-hills.jpg',
    images: [
      {
        targetFile: 'wilson-hills.jpg',
        url: '/assets/destinations/wilson-hills.jpg',
        caption: 'Cloud-draped hilltop pavilion overlooking emerald Sahyadri ridges at Wilson Hills, Valsad',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'zarwani-waterfalls',
    name: 'Zarwani Waterfalls',
    aliases: [],
    category: 'Weekend Getaways',
    sourceFile: 'Zarwani Waterfalls.jpg',
    targetFile: 'zarwani-waterfalls.jpg',
    images: [
      {
        targetFile: 'zarwani-waterfalls.jpg',
        url: '/assets/destinations/zarwani-waterfalls.jpg',
        caption: 'Natural rocky gorge and emerald plunge pool at Zarwani Waterfalls in Narmada',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'don-hill-station',
    name: 'Don Hill Station',
    aliases: [],
    category: 'Weekend Getaways',
    sourceFile: 'Don Hill Station.jpg',
    targetFile: 'don-hill-station.jpg',
    images: [
      {
        targetFile: 'don-hill-station.jpg',
        url: '/assets/destinations/don-hill-station.jpg',
        caption: 'Mist-kissed green rolling meadows and viewpoint gazebo at Don Hill Station, Dang',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'gira-waterfalls-waghai',
    name: 'Gira Waterfalls',
    aliases: [],
    category: 'Weekend Getaways',
    sourceFile: 'Gira Waterfalls.jpg',
    targetFile: 'gira-waterfalls-waghai.jpg',
    images: [
      {
        targetFile: 'gira-waterfalls-waghai.jpg',
        url: '/assets/destinations/gira-waterfalls-waghai.jpg',
        caption: 'Broad terraced basalt cascade of Gira Waterfalls along the Ambika River near Waghai',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'taranga-hills',
    name: 'Taranga Hills',
    aliases: [],
    category: 'Weekend Getaways',
    sourceFile: 'Taranga Hills.jpg',
    targetFile: 'taranga-hills.jpg',
    images: [
      {
        targetFile: 'taranga-hills.jpg',
        url: '/assets/destinations/taranga-hills.jpg',
        caption: 'Ajitnath Jain Temple sanctuary framed by granite boulder formations of Taranga Hills',
        isPrimary: true
      }
    ]
  },

  // 7. Museums (8 destinations, 8 photos)
  {
    slug: 'calico-museum-of-textiles',
    name: 'Calico Museum of Textiles',
    aliases: ['Calico Museum'],
    category: 'Museums',
    sourceFile: 'Calico Museum of Textiles.jpg',
    targetFile: 'calico-museum-of-textiles.jpg',
    images: [
      {
        targetFile: 'calico-museum-of-textiles.jpg',
        url: '/assets/destinations/calico-museum-of-textiles.jpg',
        caption: 'Intricately carved wooden Gujarati haveli portal at the Calico Museum of Textiles, Ahmedabad',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'baroda-museum-picture-gallery',
    name: 'Baroda Museum and Picture Gallery',
    aliases: ['Baroda Museum'],
    category: 'Museums',
    sourceFile: 'Baroda Museum and Picture Gallery.jpg',
    targetFile: 'baroda-museum-picture-gallery.jpg',
    images: [
      {
        targetFile: 'baroda-museum-picture-gallery.jpg',
        url: '/assets/destinations/baroda-museum-picture-gallery.jpg',
        caption: 'Red-brick Indo-Saracenic exterior of Baroda Museum and Picture Gallery in Sayaji Bagh, Vadodara',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'sardar-patel-national-memorial',
    name: 'Sardar Vallabhbhai Patel National Memorial',
    aliases: ['Sardar Patel National Memorial'],
    category: 'Museums',
    sourceFile: 'Sardar Vallabhbhai Patel National Memorial.jpg',
    targetFile: 'sardar-patel-national-memorial.jpg',
    images: [
      {
        targetFile: 'sardar-patel-national-memorial.jpg',
        url: '/assets/destinations/sardar-patel-national-memorial.jpg',
        caption: 'Historic Moti Shahi Mahal in Shahibaug housing the Sardar Vallabhbhai Patel National Memorial',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'kutch-museum-bhuj',
    name: 'Kutch Museum',
    aliases: [],
    category: 'Museums',
    sourceFile: 'Kutch Museum.jpg',
    targetFile: 'kutch-museum-bhuj.jpg',
    images: [
      {
        targetFile: 'kutch-museum-bhuj.jpg',
        url: '/assets/destinations/kutch-museum-bhuj.jpg',
        caption: 'Italian Gothic stone verandahs of Kutch Museum beside Hamirsar Lake, Bhuj',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'watson-museum-rajkot',
    name: 'Watson Museum',
    aliases: [],
    category: 'Museums',
    sourceFile: 'Watson Museum.jpg',
    targetFile: 'watson-museum-rajkot.jpg',
    images: [
      {
        targetFile: 'watson-museum-rajkot.jpg',
        url: '/assets/destinations/watson-museum-rajkot.jpg',
        caption: 'Colonial stone entrance facade of Watson Museum in Jubilee Garden, Rajkot',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'kirti-mandir-porbandar',
    name: 'Kirti Mandir Memorial Museum',
    aliases: ['Kirti Mandir'],
    category: 'Museums',
    sourceFile: 'Kirti Mandir Memorial Museum.jpg',
    targetFile: 'kirti-mandir-porbandar.jpg',
    images: [
      {
        targetFile: 'kirti-mandir-porbandar.jpg',
        url: '/assets/destinations/kirti-mandir-porbandar.jpg',
        caption: 'Heritage stone facade of Kirti Mandir, the birthplace memorial of Mahatma Gandhi in Porbandar',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'maharaja-fateh-singh-museum',
    name: 'Maharaja Fateh Singh Museum',
    aliases: [],
    category: 'Museums',
    sourceFile: 'Maharaja Fateh Singh Museum.jpg',
    targetFile: 'maharaja-fateh-singh-museum.jpg',
    images: [
      {
        targetFile: 'maharaja-fateh-singh-museum.jpg',
        url: '/assets/destinations/maharaja-fateh-singh-museum.jpg',
        caption: 'Royal paintings and bronze sculptures inside Maharaja Fateh Singh Museum, Vadodara',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'auto-world-vintage-car-museum',
    name: 'Auto World Vintage Car Museum',
    aliases: [],
    category: 'Museums',
    sourceFile: 'Auto World Vintage Car Museum.jpg',
    targetFile: 'auto-world-vintage-car-museum.jpg',
    images: [
      {
        targetFile: 'auto-world-vintage-car-museum.jpg',
        url: '/assets/destinations/auto-world-vintage-car-museum.jpg',
        caption: 'Classic vintage automobiles displayed at Auto World Vintage Car Museum, Dastan Estate, Ahmedabad',
        isPrimary: true
      }
    ]
  },

  // 8. Wellness Tourism (8 destinations, 8 photos)
  {
    slug: 'unai-hot-springs',
    name: 'Unai Hot Springs',
    aliases: [],
    category: 'Wellness Tourism',
    sourceFile: 'Unai Hot Springs.jpg',
    targetFile: 'unai-hot-springs.jpg',
    images: [
      {
        targetFile: 'unai-hot-springs.jpg',
        url: '/assets/destinations/unai-hot-springs.jpg',
        caption: 'Unai Mata Temple courtyard beside the sacred thermal hot springs in Navsari',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'tuwa-hot-springs',
    name: 'Tuwa Hot Springs',
    aliases: ['Tuva Hot Springs'],
    category: 'Wellness Tourism',
    sourceFile: 'Tuva Hot Springs.jpg',
    targetFile: 'tuwa-hot-springs.jpg',
    images: [
      {
        targetFile: 'tuwa-hot-springs.jpg',
        url: '/assets/destinations/tuwa-hot-springs.jpg',
        caption: 'Geometric grid of natural sulfur thermal water wells at Tuwa Timba Hot Springs, Panchmahal',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'tulsishyam-hot-springs',
    name: 'Tulsishyam Hot Springs',
    aliases: ['TulsiShyam Hot Springs'],
    category: 'Wellness Tourism',
    sourceFile: 'TulsiShyam Hot Springs.jpg',
    targetFile: 'tulsishyam-hot-springs.jpg',
    images: [
      {
        targetFile: 'tulsishyam-hot-springs.jpg',
        url: '/assets/destinations/tulsishyam-hot-springs.jpg',
        caption: 'Tulsishyam Temple and hot spring kund complex nestled inside the green Gir hills',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'dandi-memorial-wellness-retreat',
    name: 'National Salt Satyagraha Memorial & Beach, Dandi',
    aliases: ['National Salt Satyagraha Memorial & Beach', 'Dandi Memorial'],
    category: 'Wellness Tourism',
    sourceFile: 'National Salt Satyagraha Memorial & Beach.jpg',
    targetFile: 'dandi-memorial-wellness-retreat.jpg',
    images: [
      {
        targetFile: 'dandi-memorial-wellness-retreat.jpg',
        url: '/assets/destinations/dandi-memorial-wellness-retreat.jpg',
        caption: 'Bronze sculptures of Mahatma Gandhi and 80 satyagrahis at National Salt Satyagraha Memorial, Dandi',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'dhamma-pitha-vipassana-centre',
    name: 'Dhamma Pitha Vipassana Centre',
    aliases: ['Dhamma Pitha'],
    category: 'Wellness Tourism',
    sourceFile: 'Dhamma Pitha Vipassana Centre.jpg',
    targetFile: 'dhamma-pitha-vipassana-centre.jpg',
    images: [
      {
        targetFile: 'dhamma-pitha-vipassana-centre.jpg',
        url: '/assets/destinations/dhamma-pitha-vipassana-centre.jpg',
        caption: 'Golden pagoda spire and serene meditation domes representing Dhamma Pitha Vipassana Centre',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'saputara-nature-cure-ashram',
    name: 'Saputara Nature Cure and Wellness Ashram',
    aliases: ['Saputara Nature Cure Ashram'],
    category: 'Wellness Tourism',
    sourceFile: 'Saputara Nature Cure and Wellness Ashram.jpg',
    targetFile: 'saputara-nature-cure-ashram.jpg',
    images: [
      {
        targetFile: 'saputara-nature-cure-ashram.jpg',
        url: '/assets/destinations/saputara-nature-cure-ashram.jpg',
        caption: 'Main wooden gateway to Amrut Ayurvedic Health Care & Wellness Ashram in Saputara',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'madhavpur-coastal-wellness-retreat',
    name: 'Madhavpur Ghed Coastal Retreats',
    aliases: [],
    category: 'Wellness Tourism',
    sourceFile: 'Madhavpur Ghed Coastal Retreats.jpg',
    targetFile: 'madhavpur-coastal-wellness-retreat.jpg',
    images: [
      {
        targetFile: 'madhavpur-coastal-wellness-retreat.jpg',
        url: '/assets/destinations/madhavpur-coastal-wellness-retreat.jpg',
        caption: 'Scenic coastal shoreline highway and tranquil ocean sunset along Madhavpur Ghed',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'kabirvad-island-sanctuary',
    name: 'Kabirvad Island & Banyan Sanctuary',
    aliases: ['Kabirvad'],
    category: 'Wellness Tourism',
    sourceFile: 'Kabirvad Island & Banyan Sanctuary.jpg',
    targetFile: 'kabirvad-island-sanctuary.jpg',
    images: [
      {
        targetFile: 'kabirvad-island-sanctuary.jpg',
        url: '/assets/destinations/kabirvad-island-sanctuary.jpg',
        caption: 'Colossal aerial prop-root network of the centuries-old Kabirvad banyan tree in Narmada River',
        isPrimary: true
      }
    ]
  },

  // 9. Indus Valley Civilization (8 destinations, 8 photos)
  {
    slug: 'dholavira-harappan-city',
    name: 'Dholavira: A Harappan City',
    aliases: ['Dholavira'],
    category: 'Indus Valley Civilization',
    sourceFile: 'Dholavira  A Harappan City.jpg',
    targetFile: 'dholavira-harappan-city.jpg',
    images: [
      {
        targetFile: 'dholavira-harappan-city.jpg',
        url: '/assets/destinations/dholavira-harappan-city.jpg',
        caption: 'Dressed-stone Harappan water reservoir masonry inside UNESCO World Heritage Dholavira',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'lothal-harappan-port',
    name: 'Lothal',
    aliases: [],
    category: 'Indus Valley Civilization',
    sourceFile: 'Lothal.jpg',
    targetFile: 'lothal-harappan-port.jpg',
    images: [
      {
        targetFile: 'lothal-harappan-port.jpg',
        url: '/assets/destinations/lothal-harappan-port.jpg',
        caption: 'Excavated baked-brick tidal dockyard basin of the Harappan port city of Lothal',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'rangpur-harappan-site',
    name: 'Rangpur',
    aliases: [],
    category: 'Indus Valley Civilization',
    sourceFile: 'Rangpur.jpg',
    targetFile: 'rangpur-harappan-site.jpg',
    images: [
      {
        targetFile: 'rangpur-harappan-site.jpg',
        url: '/assets/destinations/rangpur-harappan-site.jpg',
        caption: 'Excavated ancient Harappan baked-brick structures preserved in Gujarat',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'surkotada-harappan-citadel',
    name: 'Surkotada',
    aliases: [],
    category: 'Indus Valley Civilization',
    sourceFile: 'Surkotada.jpg',
    targetFile: 'surkotada-harappan-citadel.jpg',
    images: [
      {
        targetFile: 'surkotada-harappan-citadel.jpg',
        url: '/assets/destinations/surkotada-harappan-citadel.jpg',
        caption: 'Stone-rubble ramparts and fortified citadel walls of Harappan Surkotada in Kutch',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'desalpar-harappan-settlement',
    name: 'Desalpar (Gunthli)',
    aliases: ['Desalpar'],
    category: 'Indus Valley Civilization',
    sourceFile: 'Desalpar (Gunthli).jpg',
    targetFile: 'desalpar-harappan-settlement.jpg',
    images: [
      {
        targetFile: 'desalpar-harappan-settlement.jpg',
        url: '/assets/destinations/desalpar-harappan-settlement.jpg',
        caption: 'Archaeological excavation trench showing Harappan storage vessels at Desalpar, Kutch',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'shikarpur-harappan-workshop',
    name: 'Shikarpur (Valamiyo Timbo)',
    aliases: ['Shikarpur'],
    category: 'Indus Valley Civilization',
    sourceFile: 'Shikarpur (Valamiyo Timbo).jpg',
    targetFile: 'shikarpur-harappan-workshop.jpg',
    images: [
      {
        targetFile: 'shikarpur-harappan-workshop.jpg',
        url: '/assets/destinations/shikarpur-harappan-workshop.jpg',
        caption: 'Excavated battered fortification wall of the Harappan coastal settlement at Shikarpur, Kutch',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'rojdi-harappan-settlement',
    name: 'Rojdi',
    aliases: [],
    category: 'Indus Valley Civilization',
    sourceFile: 'Rojdi.jpg',
    targetFile: 'rojdi-harappan-settlement.jpg',
    images: [
      {
        targetFile: 'rojdi-harappan-settlement.jpg',
        url: '/assets/destinations/rojdi-harappan-settlement.jpg',
        caption: 'Archival Harappan ceramic storage jar excavated from Rojdi in Saurashtra',
        isPrimary: true
      }
    ]
  },
  {
    slug: 'bhagatrav-harappan-outpost',
    name: 'Bhagatrav',
    aliases: [],
    category: 'Indus Valley Civilization',
    sourceFile: 'Bhagatrav.jpg',
    targetFile: 'bhagatrav-harappan-outpost.jpg',
    images: [
      {
        targetFile: 'bhagatrav-harappan-outpost.jpg',
        url: '/assets/destinations/bhagatrav-harappan-outpost.jpg',
        caption: 'Harappan rim-sherd archaeological illustration documented from Bhagatrav estuary excavations',
        isPrimary: true
      }
    ]
  }
];

const CATEGORY_HERO_MAP = {
  'heritage-sites': '/assets/destinations/rani-ki-vav.jpg',
  'religious-sites': '/assets/destinations/somnath-temple.jpg',
  'flora-fauna': '/assets/destinations/gir-national-park.jpg',
  'beaches': '/assets/destinations/shivrajpur-beach.jpg',
  'sanctuaries': '/assets/destinations/wild-ass-sanctuary-little-rann.jpg',
  'weekend-getaways': '/assets/destinations/saputara-hill-station.jpg',
  'museums': '/assets/destinations/baroda-museum-picture-gallery.jpg',
  'wellness-tourism': '/assets/destinations/dhamma-pitha-vipassana-centre.jpg',
  'indus-valley-civilization': '/assets/destinations/dholavira-harappan-city.jpg'
};

const BY_SLUG = Object.fromEntries(DESTINATION_IMAGE_ENTRIES.map((e) => [e.slug, e]));

function getDbImages(slug) {
  const entry = BY_SLUG[slug];
  if (!entry || !Array.isArray(entry.images) || entry.images.length === 0) {
    return [
      {
        url: PLACEHOLDER_IMAGE,
        caption: 'Destination image unavailable',
        isPrimary: true
      }
    ];
  }
  return entry.images.map(({ url, caption, isPrimary }) => ({
    url,
    caption: caption || '',
    isPrimary: Boolean(isPrimary)
  }));
}

module.exports = {
  PLACEHOLDER_IMAGE,
  DESTINATION_IMAGE_ENTRIES,
  CATEGORY_HERO_MAP,
  BY_SLUG,
  getDbImages
};
