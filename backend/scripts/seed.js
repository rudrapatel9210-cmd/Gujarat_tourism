require('../src/utils/envLoader');
const { connectDB, disconnectDB } = require('../src/config/db');
const User = require('../src/models/User');
const Category = require('../src/models/Category');
const Destination = require('../src/models/Destination');
const Package = require('../src/models/Package');
const Booking = require('../src/models/Booking');
const Review = require('../src/models/Review');
const Enquiry = require('../src/models/Enquiry');
const categoriesData = require('./data/categoriesData');
const destinationsData = require('./data/destinationsData');
const { BY_SLUG } = require('./data/destinationImagesMap');

const seedData = async () => {
  try {
    console.log('[Seed] Connecting to MongoDB...');
    await connectDB();

    console.log('[Seed] Clearing existing demo collections...');
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Destination.deleteMany({}),
      Package.deleteMany({}),
      Booking.deleteMany({}),
      Review.deleteMany({}),
      Enquiry.deleteMany({})
    ]);

    // 1. Create Users
    console.log('[Seed] Creating Administrator and Customer accounts...');
    const adminUser = await User.create({
      name: 'Gujarat Tourism Admin',
      email: 'admin@gujarattourism.gov.in',
      password: 'Admin@Gujarat2025!',
      role: 'admin',
      phone: '+91 79 23977200',
      address: {
        street: 'Udyog Bhavan, Block No. 16/17, 4th Floor, Sector 11',
        city: 'Gandhinagar',
        state: 'Gujarat',
        pincode: '382017',
        country: 'India'
      }
    });

    const demoCustomer = await User.create({
      name: 'Priya Patel',
      email: 'priya.patel@example.com',
      password: 'Travel@Gujarat2025!',
      role: 'customer',
      phone: '+91 9876543210',
      address: {
        street: '42 Sardar Patel Ring Road, Bodakdev',
        city: 'Ahmedabad',
        state: 'Gujarat',
        pincode: '380054',
        country: 'India'
      }
    });

    // 2. Create Categories & Destinations
    console.log('[Seed] Creating 9 Official Categories...');
    await Category.insertMany(categoriesData);

    console.log('[Seed] Creating all 72 authentic Gujarat Destinations (8 per category)...');
    const destinations = await Destination.insertMany(destinationsData);

    // 3. Create Tour Packages
    console.log('[Seed] Creating comprehensive Gujarat Tour Packages with day-wise itineraries...');
    const packages = await Package.create([
      {
        name: 'Vibrant Kutch & White Desert Odyssey',
        slug: 'vibrant-kutch-white-desert-odyssey',
        category: 'Beaches',
        durationDays: 5,
        durationNights: 4,
        durationText: '5 Days / 4 Nights',
        price: 24999,
        accommodationTiers: {
          budget: {
            price: 18999,
            hotelType: 'Standard Bhunga Cottages / Cozy Guest Rooms with En-suite Bath'
          },
          threeStar: {
            price: 24999,
            hotelType: 'Deluxe AC Swiss Tents at Dhordo Rann Utsav with Private Porch'
          },
          fourStar: {
            price: 34999,
            hotelType: 'Premium Luxury Suite Tents with King Beds, Royal Dining & VIP Lounge'
          }
        },
        description: 'Immerse yourself in the magical White Desert of Kutch. Experience the legendary Rann Utsav, stay in luxury desert camps, witness the full moon reflecting off pristine salt crystals, explore Harappan archaeology at UNESCO Dholavira, meet master craftspeople in tribal artisan villages, and shop for authentic Rogan art and Ajrakh block prints.',
        highlights: [
          'Full-moon walk and camel safari across the Great Rann of Kutch',
          'Luxury Swiss tent accommodation with traditional Kutchi hospitality',
          'Excursion to UNESCO World Heritage Harappan site of Dholavira',
          'Artisan village tours of Nirona (Rogan art), Hodka, and Bhujodi weaving center',
          'Panoramic views from Kala Dungar (Black Hill) and Dattatreya Temple'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Arrival in Bhuj — Gateway to Kutch & Royal Palaces',
            description: 'Arrive at Bhuj Airport or Railway Station. Meet our tour director and transfer to your hotel. Visit the 18th-century Aina Mahal (Palace of Mirrors), Prag Mahal clock tower with bell view, and the iconic Swaminarayan Temple. Evening visit to Bhujodi weaver village. Traditional Kutchi dinner.',
            meals: 'Dinner included',
            stay: 'Bhuj Heritage Hotel'
          },
          {
            day: 2,
            title: 'Journey to the Great Rann — Dhordo Desert Tent City',
            description: 'After breakfast, drive to Dhordo White Desert (85 km). Check in to your luxury tent at Rann Utsav. Enjoy traditional folk music welcome. In the late afternoon, embark on a camel cart safari to the vast White Salt Desert to witness a breathtaking sunset. Relish lavish Gujarati-Kutchi buffet dinner followed by cultural dance performances around campfire.',
            meals: 'Breakfast, Lunch & Dinner included',
            stay: 'Dhordo White Desert Tent City'
          },
          {
            day: 3,
            title: 'Kala Dungar Vantage Point & Handicraft Villages',
            description: 'Sunrise walk on the salt flats. After breakfast, excursion to Kala Dungar (Black Hill), the highest point in Kutch offering infinite 360-degree desert vistas. Visit the historic 400-year-old Dattatreya temple. On the return, explore Nirona village to witness the world-famous Rogan oil painting and copper bell crafting. Return to camp for an enchanting full moon night desert walk.',
            meals: 'Breakfast, Lunch & Dinner included',
            stay: 'Dhordo White Desert Tent City'
          },
          {
            day: 4,
            title: 'Expedition to UNESCO Dholavira — Harappan Metropolis',
            description: 'Depart early morning across the scenic NH-751D White Desert Highway causeway (Road to Heaven) to Khadir Bet island. Explore Dholavira\'s 4,500-year-old stone citadel, monumental water reservoirs, and museum. Return to Bhuj by evening.',
            meals: 'Breakfast & Packed Lunch included',
            stay: 'Bhuj Hotel'
          },
          {
            day: 5,
            title: 'Mandvi Coastal Excursion & Departure',
            description: 'Morning drive to the historic port town of Mandvi. Visit the Vijay Vilas Palace (famed film location) set amidst royal gardens, visit the 400-year-old wooden shipbuilding yards, and relax at Mandvi beach. Transfer to Bhuj Airport/Station for onward journey.',
            meals: 'Breakfast included',
            stay: 'Departure'
          }
        ],
        inclusions: [
          'Accommodation on twin-sharing basis according to selected tier',
          'Daily buffet breakfasts and authentic local dinners as per itinerary',
          'AC private transport for all sightseeing and inter-city transfers',
          'Rann desert entry permit processing and charges',
          'English/Hindi speaking government approved cultural guide'
        ],
        exclusions: [
          'Airfare or train tickets to/from Bhuj',
          'Camera fees and personal shopping expenses',
          'Adventure sports and optional ATV rides in the desert',
          'Any tips, portage, or items not mentioned in inclusions'
        ],
        images: [
          BY_SLUG['kutch-desert-wildlife-sanctuary'].images[0].url,
          BY_SLUG['dholavira-harappan-city'].images[0].url,
          BY_SLUG['vijay-vilas-palace'].images[0].url
        ],
        featured: true,
        availability: true,
        maxGroupSize: 18,
        rating: 4.9
      },
      {
        name: 'The Royal Saurashtra Pilgrimage & Wildlife Trail',
        slug: 'royal-saurashtra-pilgrimage-wildlife-trail',
        category: 'Religious Sites',
        durationDays: 6,
        durationNights: 5,
        durationText: '6 Days / 5 Nights',
        price: 29999,
        accommodationTiers: {
          budget: {
            price: 22499,
            hotelType: 'Standard 2-Star Air-Cooled Hotels / Clean Pilgrimage Dharamshalas'
          },
          threeStar: {
            price: 29999,
            hotelType: '3-Star Premium AC Hotels near Temple Sanctuaries'
          },
          fourStar: {
            price: 41999,
            hotelType: '4-Star Luxury Jungle Resorts & Palace Hotels'
          }
        },
        description: 'The definitive Saurashtra circuit. Pay homage at the sacred Jyotirlinga of Somnath and Jagat Mandir in holy Dwarka. Witness the Asiatic Lion in its only global haven at Gir National Park. Rejuvenate at pristine Blue Flag Shivrajpur Beach and marvel at the historic Junagadh fort.',
        highlights: [
          'VIP Darshan at holy Somnath Jyotirlinga and Dwarkadhish Jagat Mandir',
          'Open-top 4x4 Jeep Safari in Gir National Park with lion tracking',
          'Crossing to Bet Dwarka via India\'s longest cable-stayed Sudarshan Setu',
          'Relaxation at international Blue Flag certified Shivrajpur Beach',
          'Sound and Light evening projection show on the Arabian Sea at Somnath'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Arrival in Rajkot — Travel to Holy Dwarka',
            description: 'Arrive at Rajkot Airport or Station. Scenic drive to sacred Dwarka (220 km, 4.5 hrs). Check into your hotel. In the evening, attend the mesmerizing Sandhya Aarti at the 2,500-year-old Dwarkadhish Temple. Walk along Gomti Ghat and Dwarka beach promenade.',
            meals: 'Dinner included',
            stay: 'Dwarka Hotel'
          },
          {
            day: 2,
            title: 'Bet Dwarka, Sudarshan Setu & Shivrajpur Beach',
            description: 'Cross the magnificent Sudarshan Setu to Bet Dwarka island. Visit the ancient palace shrine of Lord Krishna and Rukmini Devi temple. In the afternoon, head to the pristine Shivrajpur Blue Flag Beach for watersports, swimming, or serene relaxation along turquoise waters.',
            meals: 'Breakfast & Dinner included',
            stay: 'Dwarka Hotel'
          },
          {
            day: 3,
            title: 'Dwarka to Porbandar & Holy Somnath',
            description: 'Drive along the coastal highway to Porbandar (105 km). Visit Kirti Mandir, the birthplace of Mahatma Gandhi, and Sudama Temple. Proceed to Somnath (130 km). In the evening, participate in the divine Aarti at Somnath Jyotirlinga followed by the spectacular Sound and Light laser show.',
            meals: 'Breakfast & Dinner included',
            stay: 'Somnath Seaside Hotel'
          },
          {
            day: 4,
            title: 'Somnath to Sasan Gir Wildlife Sanctuary',
            description: 'Morning visit to Triveni Sangam and Bhalka Tirth where Lord Krishna rested. Drive to Sasan Gir (50 km, 1.5 hrs). Check into your forest resort. Afternoon leisure by the pool or bird watching. Evening documentary on Asiatic lion conservation.',
            meals: 'Breakfast, Lunch & Dinner included',
            stay: 'Sasan Gir Jungle Resort'
          },
          {
            day: 5,
            title: 'Gir Lion Safari & Historic Junagadh Fort',
            description: 'Early morning 4x4 open Gypsy jungle safari through Gir National Park tracking Asiatic lions, leopards, and spotted deer. Return to resort for breakfast. Post lunch, visit historic Junagadh to explore Uparkot Fort, Mahabat Maqbara palace mausoleum, and Ashoka Rock Edicts.',
            meals: 'Breakfast & Dinner included',
            stay: 'Junagadh Heritage Hotel'
          },
          {
            day: 6,
            title: 'Return to Rajkot & Farewell Departure',
            description: 'After breakfast, drive to Rajkot (100 km, 2.5 hrs). Visit Watson Museum and Rotary Dolls Museum if time permits. Transfer to Rajkot Airport or Railway Station for onward journey.',
            meals: 'Breakfast included',
            stay: 'Departure'
          }
        ],
        inclusions: [
          '5 Nights accommodation across Dwarka, Somnath, Gir, and Junagadh',
          'Daily buffet breakfasts and multi-course dinners',
          'One confirmed 4x4 Gypsy Forest Safari permit with forest guide in Gir',
          'All toll taxes, parking, driver allowances, and AC vehicle transfers',
          'Temple darshan assistance and cultural briefing'
        ],
        exclusions: [
          'Air/rail transport to and from Rajkot',
          'Camera permits inside Gir Sanctuary',
          'Watersports fees at Shivrajpur Beach',
          'Personal laundry, beverages, and tips'
        ],
        images: [
          BY_SLUG['somnath-temple'].images[0].url,
          BY_SLUG['gir-national-park'].images[0].url,
          BY_SLUG['shivrajpur-beach'].images[0].url
        ],
        featured: true,
        availability: true,
        maxGroupSize: 15,
        rating: 4.9
      },
      {
        name: 'Statue of Unity & Royal Heritage Experience',
        slug: 'statue-of-unity-royal-heritage-experience',
        category: 'Heritage Sites',
        durationDays: 3,
        durationNights: 2,
        durationText: '3 Days / 2 Nights',
        price: 14999,
        accommodationTiers: {
          budget: {
            price: 11499,
            hotelType: 'Comfort Standard 2-Star Eco Lodges near Ekta Nagar'
          },
          threeStar: {
            price: 14999,
            hotelType: 'Deluxe AC Cottages at Narmada Tent City'
          },
          fourStar: {
            price: 21999,
            hotelType: 'Royal Suite Cottages with Plunge Pool & VIP Laser Show Seating'
          }
        },
        description: 'Witness the monumental Statue of Unity, the world\'s tallest sculpture, alongside the royal architecture of Vadodara. Ascend 153 meters to the statue\'s viewing gallery overlooking Sardar Sarovar Dam, enjoy an evening cruise on the Narmada River, walk through the Valley of Flowers, and tour the opulent 700-acre Laxmi Vilas Palace.',
        highlights: [
          'Express VIP Entry to Statue of Unity and 153-meter high viewing gallery',
          'Evening boat cruise and laser projection show on the colossal monument',
          'Laxmi Vilas Palace tour with audio guide in Vadodara',
          'Jungle Safari, Glow Garden, and Valley of Flowers exploration'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Vadodara Royal Palaces — Journey to Ekta Nagar',
            description: 'Arrive at Vadodara Airport/Station. Visit the grand Laxmi Vilas Palace, four times the size of Buckingham Palace, and the Maharaja Fateh Singh Museum. Post lunch, picturesque drive to Kevadia / Ekta Nagar (90 km, 2 hrs). Check into your tent city resort. Evening stroll through the illuminated Glow Garden.',
            meals: 'Dinner included',
            stay: 'Ekta Nagar Narmada Resort'
          },
          {
            day: 2,
            title: 'Statue of Unity Wonder & Narmada River Cruise',
            description: 'Dedicated day at the Statue of Unity. Ascend via high-speed elevator to the 153m Viewing Gallery inside Patel\'s chest. Visit the comprehensive museum on Indian unification. Explore the Valley of Flowers and Sardar Sarovar Dam view point. In the evening, enjoy the Ekta Narmada Cruise followed by the awe-inspiring laser light-and-sound show.',
            meals: 'Breakfast & Dinner included',
            stay: 'Ekta Nagar Narmada Resort'
          },
          {
            day: 3,
            title: 'Jungle Safari, Pet Zone & Vadodara Departure',
            description: 'Morning tour of the state-of-the-art Ekta Jungle Safari housing exotic animals from around the globe and the Butterfly Garden. Return drive to Vadodara for flight or train departure.',
            meals: 'Breakfast included',
            stay: 'Departure'
          }
        ],
        inclusions: [
          '2 Nights luxury tent / hotel stay with breakfast and dinner',
          'Statue of Unity Express Entry + Viewing Gallery tickets',
          'Laser show and Glow Garden access pass',
          'Dedicated AC vehicle throughout the tour from Vadodara'
        ],
        exclusions: [
          'Flights or train tickets to Vadodara',
          'Personal meals and souvenirs',
          'Camera permits'
        ],
        images: [
          BY_SLUG['statue-of-unity'].images[0].url,
          BY_SLUG['maharaja-fateh-singh-museum'].images[0].url
        ],
        featured: true,
        availability: true,
        maxGroupSize: 20,
        rating: 4.8
      },
      {
        name: 'UNESCO Wonders of North Gujarat',
        slug: 'unesco-wonders-north-gujarat',
        category: 'UNESCO World Heritage',
        durationDays: 4,
        durationNights: 3,
        durationText: '4 Days / 3 Nights',
        price: 17999,
        accommodationTiers: {
          budget: {
            price: 13999,
            hotelType: 'Standard City Hotels in Ahmedabad and Mehsana'
          },
          threeStar: {
            price: 17999,
            hotelType: '3-Star Premium Heritage Havelis & Boutique Hotels'
          },
          fourStar: {
            price: 26999,
            hotelType: '4-Star Royal Palaces and Luxury Heritage Properties'
          }
        },
        description: 'A deep cultural journey through Gujarat\'s greatest architectural masterpieces. Marvel at the 11th-century subterranean inverted temple of Rani ki Vav in Patan, gaze upon the equinoctial alignment of Modhera Sun Temple, witness authentic Patan Patola double-ikat weaving, and discover Ahmedabad\'s UNESCO walled city.',
        highlights: [
          'UNESCO Rani ki Vav stepwell guided archaeological exploration',
          'Modhera Sun Temple and sacred Surya Kund stepped tank',
          'Live masterclass with Salvi family Patan Patola silk weavers',
          'Heritage walk through Old Ahmedabad medieval Pols and Havelis',
          'Visit to Sabarmati Gandhi Ashram and Sidi Saiyyed stone filigree jali'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Welcome to UNESCO Ahmedabad — Living Heritage',
            description: 'Arrive at Ahmedabad. Check in to your heritage hotel. Visit Sabarmati Gandhi Ashram, Sidi Saiyyed Mosque with its famous Tree of Life jali, and Adalaj Stepwell. Evening street food walk at historic Manek Chowk.',
            meals: 'Dinner included',
            stay: 'Ahmedabad Heritage Hotel'
          },
          {
            day: 2,
            title: 'Old City Morning Walk & Textile Heritage',
            description: 'Join the sunrise Heritage Walk through the narrow pols, secret passages, and carved wooden havelis of the walled city. Afternoon tour of the world-renowned Calico Museum of Textiles (subject to advance slot) or Sanskar Kendra. Traditional Gujarati Thali dinner.',
            meals: 'Breakfast & Dinner included',
            stay: 'Ahmedabad Heritage Hotel'
          },
          {
            day: 3,
            title: 'Patan Rani ki Vav & Modhera Sun Temple',
            description: 'Full-day excursion to North Gujarat. First visit Patan\'s Rani ki Vav, descending its seven subterranean sculptural terraces. Visit a master Patola weaving workshop where single sarees take six months to craft. Proceed to Modhera Sun Temple to marvel at the 52 carved pillars and geometric step-tank. Return to Ahmedabad.',
            meals: 'Breakfast & Lunch included',
            stay: 'Ahmedabad Heritage Hotel'
          },
          {
            day: 4,
            title: 'Champaner-Pavagadh UNESCO Excursion & Departure',
            description: 'Morning drive to Champaner-Pavagadh Archaeological Park, an intact pre-Mughal Islamic city. Explore Jami Masjid and Kevada Mosque. Transfer to Ahmedabad Airport for departure.',
            meals: 'Breakfast included',
            stay: 'Departure'
          }
        ],
        inclusions: [
          '3 Nights accommodation in curated heritage boutique properties',
          'Daily traditional Gujarati and continental breakfasts + dinners',
          'All monument entry tickets and English-speaking expert guide',
          'Chauffeured AC sedan/SUV throughout the tour'
        ],
        exclusions: [
          'Air/train tickets to Ahmedabad',
          'Personal shopping and laundry',
          'Gratuities'
        ],
        images: [
          BY_SLUG['rani-ki-vav'].images[0].url,
          BY_SLUG['modhera-sun-temple'].images[0].url,
          BY_SLUG['champaner-pavagadh'].images[0].url
        ],
        featured: true,
        availability: true,
        maxGroupSize: 16,
        rating: 4.8
      },
      {
        name: 'The Golden Triangle of Gujarat',
        slug: 'golden-triangle-gujarat',
        category: 'Heritage Sites',
        durationDays: 7,
        durationNights: 6,
        durationText: '7 Days / 6 Nights',
        price: 36999,
        accommodationTiers: {
          budget: {
            price: 27999,
            hotelType: 'Standard 2-Star Accommodations with AC'
          },
          threeStar: {
            price: 36999,
            hotelType: '3-Star Premium Deluxe Hotels & Forest Lodges'
          },
          fourStar: {
            price: 52999,
            hotelType: '4-Star Palaces, Luxury Desert Camps & Wildlife Resorts'
          }
        },
        description: 'The ultimate Grand Tour of Gujarat covering the premier cultural, wildlife, and natural attractions across Ahmedabad, Statue of Unity, Gir Forest, Somnath, and Dwarka.',
        highlights: [
          'Complete circuit covering 4 UNESCO and national heritage landmarks',
          'Viewing gallery at the Statue of Unity in Kevadia',
          'Asiatic Lion Jungle Safari in Sasan Gir',
          'Evening Aarti ceremonies at Somnath and Dwarkadhish',
          'Ahmedabad World Heritage city walking tour'
        ],
        itinerary: [
          {
            day: 1,
            title: 'Arrival in Ahmedabad — Heritage Sightseeing',
            description: 'Arrive in Ahmedabad. Visit Gandhi Ashram, Sidi Saiyyed Jali, and Adalaj Stepwell. Evening dinner featuring authentic Gujarati Thali.',
            meals: 'Dinner included',
            stay: 'Ahmedabad Hotel'
          },
          {
            day: 2,
            title: 'Ahmedabad to Statue of Unity (Ekta Nagar)',
            description: 'Drive to Statue of Unity. Ascend to 153m viewing gallery. Evening laser projection show.',
            meals: 'Breakfast & Dinner included',
            stay: 'Ekta Nagar Resort'
          },
          {
            day: 3,
            title: 'Ekta Nagar to Sasan Gir Forest Sanctuary',
            description: 'Scenic travel across central Saurashtra to Sasan Gir. Evening nature orientation.',
            meals: 'Breakfast & Dinner included',
            stay: 'Gir Forest Resort'
          },
          {
            day: 4,
            title: 'Gir Lion Jungle Safari — Somnath Jyotirlinga',
            description: 'Morning 4x4 open Gypsy safari in Gir tracking Asiatic lions. Afternoon drive to Somnath. Attend evening sea-facing Aarti.',
            meals: 'Breakfast & Dinner included',
            stay: 'Somnath Hotel'
          },
          {
            day: 5,
            title: 'Somnath to Holy Dwarka via Porbandar',
            description: 'Visit Kirti Mandir in Porbandar, proceed to Dwarka. Attend Sandhya Aarti at Jagat Mandir.',
            meals: 'Breakfast & Dinner included',
            stay: 'Dwarka Hotel'
          },
          {
            day: 6,
            title: 'Bet Dwarka, Sudarshan Setu & Shivrajpur Beach',
            description: 'Island excursion across Sudarshan Setu and sunset at Shivrajpur Blue Flag Beach.',
            meals: 'Breakfast & Dinner included',
            stay: 'Dwarka Hotel'
          },
          {
            day: 7,
            title: 'Dwarka to Rajkot/Ahmedabad & Departure',
            description: 'Transfer to Rajkot or Ahmedabad Airport for departure flights.',
            meals: 'Breakfast included',
            stay: 'Departure'
          }
        ],
        inclusions: [
          '6 Nights accommodation across top-rated properties',
          'Buffet breakfasts and dinners daily',
          'All monument tickets including Statue of Unity and Gir Safari',
          'Dedicated chauffeur-driven AC transport'
        ],
        exclusions: [
          'Flights to/from Gujarat',
          'Personal expenses and tips'
        ],
        images: [
          BY_SLUG['dwarkadhish-temple'].images[0].url,
          BY_SLUG['historic-city-of-ahmedabad'].images[0].url,
          BY_SLUG['gir-national-park'].images[0].url
        ],
        featured: true,
        availability: true,
        maxGroupSize: 14,
        rating: 5.0
      }
    ]);

    // 4. Create Sample Bookings for demo customer
    console.log('[Seed] Creating demo verified bookings...');
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);

    const booking1 = await Booking.create({
      bookingReference: 'GUJ-20261115-A109',
      user: demoCustomer._id,
      package: packages[0]._id,
      packageSnapshot: {
        name: packages[0].name,
        slug: packages[0].slug,
        durationText: packages[0].durationText,
        category: packages[0].category,
        image: packages[0].images[0],
        accommodationTier: 'threeStar',
        hotelType: packages[0].accommodationTiers.threeStar.hotelType,
        unitPrice: packages[0].accommodationTiers.threeStar.price
      },
      travelDate: futureDate,
      travellers: [
        {
          fullName: 'Priya Patel',
          age: 29,
          gender: 'Female',
          idProofType: 'Aadhaar',
          idProofNumber: 'XXXX-XXXX-4589'
        },
        {
          fullName: 'Rajesh Patel',
          age: 32,
          gender: 'Male',
          idProofType: 'Passport',
          idProofNumber: 'Z8923412'
        }
      ],
      travellerCount: 2,
      contactInfo: {
        contactName: 'Priya Patel',
        contactEmail: 'priya.patel@example.com',
        contactPhone: '+91 9876543210'
      },
      specialRequests: 'Vegetarian Kutchi Jain cuisine preferred, quiet tent location.',
      subtotal: packages[0].accommodationTiers.threeStar.price * 2,
      taxAmount: Math.round(packages[0].accommodationTiers.threeStar.price * 2 * 0.05),
      totalAmount: Math.round(packages[0].accommodationTiers.threeStar.price * 2 * 1.05),
      bookingStatus: 'confirmed',
      paymentStatus: 'paid',
      paymentDetails: {
        provider: 'Razorpay',
        orderId: 'order_test_kutch_001',
        paymentId: 'pay_test_kutch_991',
        signature: 'sig_verified_mock_test',
        paidAt: new Date()
      }
    });

    // 5. Create Reviews
    console.log('[Seed] Creating authentic reviews...');
    await Review.create([
      {
        user: demoCustomer._id,
        userName: 'Priya Patel',
        package: packages[0]._id,
        targetName: 'Vibrant Kutch & White Desert Odyssey',
        rating: 5,
        title: 'An ethereal dream under the full moon sky!',
        comment: 'Walking on the crystalline salt of the Great Rann of Kutch under the full moon was one of the most magical experiences of my life. The tent city was luxurious, and the local Kutchi cuisine was utterly delicious!',
        isApproved: true
      },
      {
        user: demoCustomer._id,
        userName: 'Vikramaditya Shah',
        destination: destinations[0]._id,
        targetName: 'Statue of Unity',
        rating: 5,
        title: 'Architectural pride of modern India',
        comment: 'The scale of the Statue of Unity leaves you speechless. Viewing gallery at 153 meters gave us an astonishing panorama of Sardar Sarovar and the Narmada river valley. Extremely well managed and clean!',
        isApproved: true
      },
      {
        user: demoCustomer._id,
        userName: 'Aarav Mehta',
        destination: destinations[2]._id,
        targetName: 'Gir National Park',
        rating: 5,
        title: 'Sighted 4 Asiatic lions on our first morning safari!',
        comment: 'Sasan Gir surpassed all expectations. Our naturalist forest guide was exceptional. We saw a mother lioness with two cubs drinking by the waterhole at 7 AM. Truly an unforgettable wildlife encounter.',
        isApproved: true
      }
    ]);

    // 6. Create Contact Enquiries
    console.log('[Seed] Creating sample enquiries...');
    await Enquiry.create([
      {
        name: 'Sunil Rao',
        email: 'sunil.rao@example.com',
        phone: '+91 9448123456',
        subject: 'Custom family itinerary for Dwarka-Somnath senior citizens',
        message: 'Namaste! We are planning a 5-day pilgrimage tour for my elderly parents in November. Could you confirm if wheelchair assistance and electric carts are available at Dwarkadhish and Somnath temples?',
        status: 'new'
      },
      {
        name: 'Elena Rostova',
        email: 'elena.rostova@traveler.org',
        phone: '+44 20 7946 0991',
        subject: 'Photography permits for Rann Utsav & Dholavira Harappan site',
        message: 'Hello Gujarat Tourism team, I am an international architectural photographer planning an editorial feature on Dholavira and Rani ki Vav. How do I apply for professional tripod and filming authorization?',
        status: 'in_progress',
        adminNotes: 'Forwarded to Department of Information & Tourism PR desk.'
      }
    ]);

    console.log('========================================================');
    console.log(' SEEDING COMPLETED SUCCESSFULLY');
    console.log(' Admin: admin@gujarattourism.gov.in / Admin@Gujarat2025!');
    console.log(' Customer: priya.patel@example.com / Travel@Gujarat2025!');
    console.log(` Seeded ${destinations.length} Destinations, ${packages.length} Packages.`);
    console.log('========================================================');

    if (require.main === module) {
      await disconnectDB();
      process.exit(0);
    }
  } catch (err) {
    console.error('[Seed Error]:', err);
    if (require.main === module) {
      process.exit(1);
    } else {
      throw err;
    }
  }
};

if (require.main === module) {
  seedData();
}

module.exports = seedData;

