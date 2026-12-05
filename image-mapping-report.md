# Gujarat Tourism Image Mapping Report

## Summary Overview

- **Source Image Folder:** `F:\Tour\Picture\` (73 original `.jpg` files preserved intact; 0 deletions, 0 overwrites, 0 renames)
- **Angular Static Asset Directory:** `frontend/public/assets/destinations/` (configured via `frontend/angular.json` `public` asset glob, served at `/assets/destinations/<slug>.jpg`)
- **Normalized Assets Generated:** 73 destination `.jpg` files + 1 fallback placeholder (`placeholder.svg`) = 74 total files in `frontend/public/assets/destinations/`
- **Database Destinations Covered:** 72 / 72 across 9 official categories (8 destinations per category)
- **Missing Destination Photos:** 0
- **Centralized Mapping Sources:**
  - Backend seed mapping: [destinationImagesMap.js](file:///f:/Tour/backend/scripts/data/destinationImagesMap.js)
  - Sync/normalization script: [syncDestinationImages.js](file:///f:/Tour/backend/scripts/syncDestinationImages.js)
  - Frontend Angular registry: [destination-images.ts](file:///f:/Tour/frontend/src/app/core/constants/destination-images.ts)
  - Road Odyssey waypoints: [safari-waypoints.data.ts](file:///f:/Tour/frontend/src/app/features/home/safari-waypoints.data.ts)

## Complete Destination-to-Image Mapping (72 Destinations / 73 Photos)

| Destination Name | Category | Picture Filename | Ext | Dimensions | Size | Website Asset Path | Image Status | Match |
|---|---|---|---|---|---|---|---|---|
| Rani ki Vav (Queen's Stepwell) | Heritage Sites | Rani Ki Vav, Gujarat.jpg | .jpg | 736x1104 | 173.0 KB | `/assets/destinations/rani-ki-vav.jpg` (Primary) | Available | Correct |
| Modhera Sun Temple | Heritage Sites | Modhera Sun Temple.jpg | .jpg | 2048x1536 | 835.5 KB | `/assets/destinations/modhera-sun-temple.jpg` (Primary) | Available | Correct |
| Champaner-Pavagadh Archaeological Park | Heritage Sites | Champaner-Pavagadh Archaeological Park.jpg | .jpg | 2048x1371 | 307.4 KB | `/assets/destinations/champaner-pavagadh.jpg` (Primary) | Available | Correct |
| Historic City of Ahmedabad | Heritage Sites | Historic City of Ahmedabad.jpg | .jpg | 750x500 | 67.7 KB | `/assets/destinations/historic-city-of-ahmedabad.jpg` (Primary) | Available | Correct |
| Uparkot Fort | Heritage Sites | Uparkot Fort.jpg | .jpg | 2048x1149 | 479.2 KB | `/assets/destinations/uparkot-fort.jpg` (Primary) | Available | Correct |
| Lakhota Palace & Museum | Heritage Sites | Lakhota Palace and Museum.jpg | .jpg | 1200x675 | 80.4 KB | `/assets/destinations/lakhota-palace.jpg` (Primary) | Available | Correct |
| Vijay Vilas Palace | Heritage Sites | Vijay Vilas Palace.jpg | .jpg | 1500x1000 | 268.7 KB | `/assets/destinations/vijay-vilas-palace.jpg` (Primary) | Available | Correct |
| Prag Mahal & Aina Mahal | Heritage Sites | Prag Mahal.jpg | .jpg | 1600x1200 | 398.7 KB | `/assets/destinations/prag-mahal.jpg` (Primary) | Available | Correct |
| Prag Mahal & Aina Mahal (Aina Mahal Gallery) | Heritage Sites | Aina Mahal.jpg | .jpg | 480x640 | 81.2 KB | `/assets/destinations/aina-mahal.jpg` (Secondary Gallery) | Available | Correct |
| Somnath Jyotirlinga Temple | Religious Sites | Somnath Jyotirlinga Temple.jpg | .jpg | 1147x860 | 130.2 KB | `/assets/destinations/somnath-temple.jpg` (Primary) | Available | Correct |
| Dwarkadhish Temple (Jagat Mandir) | Religious Sites | Dwarkadhish Temple.jpg | .jpg | 652x434 | 65.5 KB | `/assets/destinations/dwarkadhish-temple.jpg` (Primary) | Available | Correct |
| Ambaji Temple & Gabbar Hill | Religious Sites | Ambaji Temple & Gabbar Hill.jpg | .jpg | 750x450 | 50.0 KB | `/assets/destinations/ambaji-temple.jpg` (Primary) | Available | Correct |
| Palitana Shatrunjaya Temples | Religious Sites | Palitana Shatrunjaya Temples.jpg | .jpg | 1920x1280 | 504.6 KB | `/assets/destinations/palitana-temples.jpg` (Primary) | Available | Correct |
| Nageshwar Jyotirlinga | Religious Sites | Nageshwar Jyotirlinga.jpg | .jpg | 1280x720 | 261.1 KB | `/assets/destinations/nageshwar-jyotirlinga.jpg` (Primary) | Available | Correct |
| Akshardham Temple | Religious Sites | Akshardham Temple.jpg | .jpg | 1200x1080 | 171.7 KB | `/assets/destinations/akshardham-gandhinagar.jpg` (Primary) | Available | Correct |
| Dakor Ranchhodraiji Temple | Religious Sites | Dakor Ranchhodraiji Temple.jpg | .jpg | 1200x799 | 147.3 KB | `/assets/destinations/dakor-ranchhodraiji.jpg` (Primary) | Available | Correct |
| Shamlaji Temple | Religious Sites | Shamlaji Temple.jpg | .jpg | 2048x1149 | 378.8 KB | `/assets/destinations/shamlaji-temple.jpg` (Primary) | Available | Correct |
| Gir National Park | Flora & Fauna | Gir National Park.jpg | .jpg | 1200x900 | 159.9 KB | `/assets/destinations/gir-national-park.jpg` (Primary) | Available | Correct |
| Blackbuck National Park, Velavadar | Flora & Fauna | Blackbuck National Park, Velavadar.jpg | .jpg | 800x580 | 86.3 KB | `/assets/destinations/velavadar-blackbuck-national-park.jpg` (Primary) | Available | Correct |
| Marine National Park, Gulf of Kutch | Flora & Fauna | Marine National Park, Gulf of Kutch.jpg | .jpg | 1920x1161 | 443.2 KB | `/assets/destinations/marine-national-park-jamnagar.jpg` (Primary) | Available | Correct |
| Vansda National Park | Flora & Fauna | Vansda National Park.jpg | .jpg | 1080x810 | 139.7 KB | `/assets/destinations/vansda-national-park.jpg` (Primary) | Available | Correct |
| Thol Lake Bird Sanctuary | Flora & Fauna | Thol Lake Bird Sanctuary.jpg | .jpg | 1200x800 | 106.4 KB | `/assets/destinations/thol-lake-bird-sanctuary.jpg` (Primary) | Available | Correct |
| Khijadiya Bird Sanctuary | Flora & Fauna | Khijadiya Bird Sanctuary.jpg | .jpg | 825x826 | 105.7 KB | `/assets/destinations/khijadiya-bird-sanctuary.jpg` (Primary) | Available | Correct |
| Nal Sarovar Bird Sanctuary | Flora & Fauna | Nal Sarovar Bird Sanctuary.jpg | .jpg | 1600x1143 | 221.3 KB | `/assets/destinations/nal-sarovar-bird-sanctuary.jpg` (Primary) | Available | Correct |
| Purna Wildlife Sanctuary | Flora & Fauna | Purna Wildlife Sanctuary.jpg | .jpg | 1500x721 | 431.9 KB | `/assets/destinations/purna-wildlife-sanctuary.jpg` (Primary) | Available | Correct |
| Shivrajpur Beach | Beaches | Shivrajpur Beach.jpg | .jpg | 1024x1024 | 113.3 KB | `/assets/destinations/shivrajpur-beach.jpg` (Primary) | Available | Correct |
| Mandvi Beach | Beaches | Mandvi Beach.jpg | .jpg | 1147x860 | 93.6 KB | `/assets/destinations/mandvi-beach.jpg` (Primary) | Available | Correct |
| Dumas Beach | Beaches | Dumas Beach.jpg | .jpg | 2048x1152 | 432.0 KB | `/assets/destinations/dumas-beach.jpg` (Primary) | Available | Correct |
| Somnath Beach | Beaches | Somnath Beach.jpg | .jpg | 595x446 | 40.2 KB | `/assets/destinations/somnath-beach.jpg` (Primary) | Available | Correct |
| Madhavpur Beach | Beaches | Madhavpur Beach.jpg | .jpg | 1080x612 | 93.5 KB | `/assets/destinations/madhavpur-beach.jpg` (Primary) | Available | Correct |
| Tithal Beach | Beaches | Tithal Beach.jpg | .jpg | 1500x1001 | 187.7 KB | `/assets/destinations/tithal-beach.jpg` (Primary) | Available | Correct |
| Suvali Beach | Beaches | Suvali Beach.jpg | .jpg | 750x400 | 35.6 KB | `/assets/destinations/suvali-beach.jpg` (Primary) | Available | Correct |
| Chorwad Beach | Beaches | Chorwad Beach.jpg | .jpg | 1024x576 | 115.2 KB | `/assets/destinations/chorwad-beach.jpg` (Primary) | Available | Correct |
| Wild Ass Sanctuary, Little Rann of Kutch | Sanctuaries | Wild Ass Sanctuary, Little Rann of Kutch.jpg | .jpg | 1000x667 | 95.9 KB | `/assets/destinations/wild-ass-sanctuary-little-rann.jpg` (Primary) | Available | Correct |
| Kutch Desert Wildlife Sanctuary | Sanctuaries | Kutch Desert Wildlife Sanctuary.jpg | .jpg | 650x442 | 36.5 KB | `/assets/destinations/kutch-desert-wildlife-sanctuary.jpg` (Primary) | Available | Correct |
| Jessore Sloth Bear Sanctuary | Sanctuaries | Jessore Sloth Bear Sanctuary.jpg | .jpg | 1500x721 | 132.8 KB | `/assets/destinations/jessore-sloth-bear-sanctuary.jpg` (Primary) | Available | Correct |
| Shoolpaneshwar Wildlife Sanctuary | Sanctuaries | Shoolpaneshwar Wildlife Sanctuary.jpg | .jpg | 1000x667 | 158.3 KB | `/assets/destinations/shoolpaneshwar-wildlife-sanctuary.jpg` (Primary) | Available | Correct |
| Barda Wildlife Sanctuary | Sanctuaries | Barda Wildlife Sanctuary.jpg | .jpg | 1280x719 | 140.8 KB | `/assets/destinations/barda-wildlife-sanctuary.jpg` (Primary) | Available | Correct |
| Ratanmahal Sloth Bear Sanctuary | Sanctuaries | Ratanmahal Sloth Bear Sanctuary.jpg | .jpg | 1000x667 | 102.8 KB | `/assets/destinations/ratanmahal-sloth-bear-sanctuary.jpg` (Primary) | Available | Correct |
| Porbandar Bird Sanctuary | Sanctuaries | Porbandar Bird Sanctuary.jpg | .jpg | 600x450 | 41.0 KB | `/assets/destinations/porbandar-bird-sanctuary.jpg` (Primary) | Available | Correct |
| Gaga Wildlife Sanctuary | Sanctuaries | Gaga Wildlife Sanctuary.jpg | .jpg | 1500x721 | 134.7 KB | `/assets/destinations/gaga-wildlife-sanctuary.jpg` (Primary) | Available | Correct |
| Saputara Hill Station | Weekend Getaways | Saputara Hill Station.jpg | .jpg | 2000x1500 | 503.3 KB | `/assets/destinations/saputara-hill-station.jpg` (Primary) | Available | Correct |
| Statue of Unity & Kevadia | Weekend Getaways | Statue of Unity & Kevadia.jpg | .jpg | 971x546 | 51.7 KB | `/assets/destinations/statue-of-unity.jpg` (Primary) | Available | Correct |
| Polo Forest | Weekend Getaways | Polo Forest.jpg | .jpg | 4587x3440 | 3953.5 KB | `/assets/destinations/polo-forest.jpg` (Primary) | Available | Correct |
| Wilson Hills | Weekend Getaways | Wilson Hills.jpg | .jpg | 1000x750 | 45.5 KB | `/assets/destinations/wilson-hills.jpg` (Primary) | Available | Correct |
| Zarwani Waterfalls | Weekend Getaways | Zarwani Waterfalls.jpg | .jpg | 1147x860 | 227.0 KB | `/assets/destinations/zarwani-waterfalls.jpg` (Primary) | Available | Correct |
| Don Hill Station | Weekend Getaways | Don Hill Station.jpg | .jpg | 1000x667 | 82.2 KB | `/assets/destinations/don-hill-station.jpg` (Primary) | Available | Correct |
| Gira Waterfalls | Weekend Getaways | Gira Waterfalls.jpg | .jpg | 1280x853 | 337.5 KB | `/assets/destinations/gira-waterfalls-waghai.jpg` (Primary) | Available | Correct |
| Taranga Hills | Weekend Getaways | Taranga Hills.jpg | .jpg | 1147x860 | 143.0 KB | `/assets/destinations/taranga-hills.jpg` (Primary) | Available | Correct |
| Calico Museum of Textiles | Museums | Calico Museum of Textiles.jpg | .jpg | 600x400 | 66.1 KB | `/assets/destinations/calico-museum-of-textiles.jpg` (Primary) | Available | Correct |
| Baroda Museum and Picture Gallery | Museums | Baroda Museum and Picture Gallery.jpg | .jpg | 1080x809 | 214.6 KB | `/assets/destinations/baroda-museum-picture-gallery.jpg` (Primary) | Available | Correct |
| Sardar Vallabhbhai Patel National Memorial | Museums | Sardar Vallabhbhai Patel National Memorial.jpg | .jpg | 1280x720 | 149.6 KB | `/assets/destinations/sardar-patel-national-memorial.jpg` (Primary) | Available | Correct |
| Kutch Museum | Museums | Kutch Museum.jpg | .jpg | 1500x721 | 269.2 KB | `/assets/destinations/kutch-museum-bhuj.jpg` (Primary) | Available | Correct |
| Watson Museum | Museums | Watson Museum.jpg | .jpg | 738x554 | 116.1 KB | `/assets/destinations/watson-museum-rajkot.jpg` (Primary) | Available | Correct |
| Kirti Mandir Memorial Museum | Museums | Kirti Mandir Memorial Museum.jpg | .jpg | 1000x750 | 139.4 KB | `/assets/destinations/kirti-mandir-porbandar.jpg` (Primary) | Available | Correct |
| Maharaja Fateh Singh Museum | Museums | Maharaja Fateh Singh Museum.jpg | .jpg | 1000x628 | 121.4 KB | `/assets/destinations/maharaja-fateh-singh-museum.jpg` (Primary) | Available | Correct |
| Auto World Vintage Car Museum | Museums | Auto World Vintage Car Museum.jpg | .jpg | 1200x800 | 171.0 KB | `/assets/destinations/auto-world-vintage-car-museum.jpg` (Primary) | Available | Correct |
| Unai Hot Springs | Wellness Tourism | Unai Hot Springs.jpg | .jpg | 1200x900 | 193.7 KB | `/assets/destinations/unai-hot-springs.jpg` (Primary) | Available | Correct |
| Tuwa Hot Springs | Wellness Tourism | Tuva Hot Springs.jpg | .jpg | 759x422 | 91.5 KB | `/assets/destinations/tuwa-hot-springs.jpg` (Primary) | Available | Correct |
| Tulsishyam Hot Springs | Wellness Tourism | TulsiShyam Hot Springs.jpg | .jpg | 1529x860 | 277.0 KB | `/assets/destinations/tulsishyam-hot-springs.jpg` (Primary) | Available | Correct |
| National Salt Satyagraha Memorial & Beach, Dandi | Wellness Tourism | National Salt Satyagraha Memorial & Beach.jpg | .jpg | 1200x674 | 95.1 KB | `/assets/destinations/dandi-memorial-wellness-retreat.jpg` (Primary) | Available | Correct |
| Dhamma Pitha Vipassana Centre | Wellness Tourism | Dhamma Pitha Vipassana Centre.jpg | .jpg | 950x400 | 84.4 KB | `/assets/destinations/dhamma-pitha-vipassana-centre.jpg` (Primary) | Available | Correct |
| Saputara Nature Cure and Wellness Ashram | Wellness Tourism | Saputara Nature Cure and Wellness Ashram.jpg | .jpg | 1920x699 | 277.7 KB | `/assets/destinations/saputara-nature-cure-ashram.jpg` (Primary) | Available | Correct |
| Madhavpur Ghed Coastal Retreats | Wellness Tourism | Madhavpur Ghed Coastal Retreats.jpg | .jpg | 1529x860 | 182.8 KB | `/assets/destinations/madhavpur-coastal-wellness-retreat.jpg` (Primary) | Available | Correct |
| Kabirvad Island & Banyan Sanctuary | Wellness Tourism | Kabirvad Island & Banyan Sanctuary.jpg | .jpg | 1147x860 | 390.7 KB | `/assets/destinations/kabirvad-island-sanctuary.jpg` (Primary) | Available | Correct |
| Dholavira: A Harappan City | Indus Valley Civilization | Dholavira  A Harappan City.jpg | .jpg | 2048x1365 | 567.7 KB | `/assets/destinations/dholavira-harappan-city.jpg` (Primary) | Available | Correct |
| Lothal | Indus Valley Civilization | Lothal.jpg | .jpg | 584x389 | 30.7 KB | `/assets/destinations/lothal-harappan-port.jpg` (Primary) | Available | Correct |
| Rangpur | Indus Valley Civilization | Rangpur.jpg | .jpg | 1600x1200 | 504.8 KB | `/assets/destinations/rangpur-harappan-site.jpg` (Primary) | Available | Correct |
| Surkotada | Indus Valley Civilization | Surkotada.jpg | .jpg | 960x720 | 181.3 KB | `/assets/destinations/surkotada-harappan-citadel.jpg` (Primary) | Available | Correct |
| Desalpar (Gunthli) | Indus Valley Civilization | Desalpar (Gunthli).jpg | .jpg | 650x431 | 38.6 KB | `/assets/destinations/desalpar-harappan-settlement.jpg` (Primary) | Available | Correct |
| Shikarpur (Valamiyo Timbo) | Indus Valley Civilization | Shikarpur (Valamiyo Timbo).jpg | .jpg | 800x600 | 103.9 KB | `/assets/destinations/shikarpur-harappan-workshop.jpg` (Primary) | Available | Correct |
| Rojdi | Indus Valley Civilization | Rojdi.jpg | .jpg | 400x466 | 15.5 KB | `/assets/destinations/rojdi-harappan-settlement.jpg` (Primary) | Available | Correct |
| Bhagatrav | Indus Valley Civilization | Bhagatrav.jpg | .jpg | 1513x860 | 70.3 KB | `/assets/destinations/bhagatrav-harappan-outpost.jpg` (Primary) | Available | Correct |

## Official Category Hero Images (9 Categories)

| Category Name | Category Slug | Website Asset Path | Image Status | Match |
|---|---|---|---|---|
| Heritage Sites | `heritage-sites` | `/assets/destinations/rani-ki-vav.jpg` | Available | Correct |
| Religious Sites | `religious-sites` | `/assets/destinations/somnath-temple.jpg` | Available | Correct |
| Flora & Fauna | `flora-fauna` | `/assets/destinations/gir-national-park.jpg` | Available | Correct |
| Beaches | `beaches` | `/assets/destinations/shivrajpur-beach.jpg` | Available | Correct |
| Sanctuaries | `sanctuaries` | `/assets/destinations/wild-ass-sanctuary-little-rann.jpg` | Available | Correct |
| Weekend Getaways | `weekend-getaways` | `/assets/destinations/saputara-hill-station.jpg` | Available | Correct |
| Museums | `museums` | `/assets/destinations/baroda-museum-picture-gallery.jpg` | Available | Correct |
| Wellness Tourism | `wellness-tourism` | `/assets/destinations/dhamma-pitha-vipassana-centre.jpg` | Available | Correct |
| Indus Valley Civilization | `indus-valley-civilization` | `/assets/destinations/dholavira-harappan-city.jpg` | Available | Correct |

## Curated Tour Packages Mapping (5 Packages)

| Package Name | Slug | Category | Website Asset Path | Image Status | Match |
|---|---|---|---|---|---|
| Vibrant Kutch & White Desert Odyssey | `vibrant-kutch-white-desert-odyssey` | Beaches | `/assets/destinations/kutch-desert-wildlife-sanctuary.jpg` | Available | Correct |
| The Royal Saurashtra Pilgrimage & Wildlife Trail | `royal-saurashtra-pilgrimage-wildlife-trail` | Religious Sites | `/assets/destinations/somnath-temple.jpg` | Available | Correct |
| Statue of Unity & Royal Heritage Experience | `statue-of-unity-royal-heritage-experience` | Heritage Sites | `/assets/destinations/statue-of-unity.jpg` | Available | Correct |
| UNESCO Wonders of North Gujarat | `unesco-wonders-north-gujarat` | UNESCO World Heritage | `/assets/destinations/rani-ki-vav.jpg` | Available | Correct |
| The Golden Triangle of Gujarat | `golden-triangle-gujarat` | Heritage Sites | `/assets/destinations/dwarkadhish-temple.jpg` | Available | Correct |

## Frontend & Backend Files Integrated

- **Backend Data & Static Delivery:** [destinationImagesMap.js](file:///f:/Tour/backend/scripts/data/destinationImagesMap.js), [syncDestinationImages.js](file:///f:/Tour/backend/scripts/syncDestinationImages.js), [categoriesData.js](file:///f:/Tour/backend/scripts/data/categoriesData.js), [seed.js](file:///f:/Tour/backend/scripts/seed.js), [generateSafariWaypoints.js](file:///f:/Tour/backend/scripts/generateSafariWaypoints.js), [app.js](file:///f:/Tour/backend/src/app.js), and all 9 category destination data files (`destinations*.js`).
- **Centralized Frontend Registry & Placeholder:** [destination-images.ts](file:///f:/Tour/frontend/src/app/core/constants/destination-images.ts), [placeholder.svg](file:///f:/Tour/frontend/public/assets/destinations/placeholder.svg).
- **Home & Navigation Pages:** [home.component.ts](file:///f:/Tour/frontend/src/app/features/home/home.component.ts) (4 hero slides, 9 category cards, placeholder handler), [safari-waypoints.data.ts](file:///f:/Tour/frontend/src/app/features/home/safari-waypoints.data.ts) (72 Road Odyssey waypoints).
- **Destinations & Categories:** [destinations-list.component.ts](file:///f:/Tour/frontend/src/app/features/destinations/destinations-list/destinations-list.component.ts), [category-detail.component.ts](file:///f:/Tour/frontend/src/app/features/destinations/category-detail/category-detail.component.ts), [destination-detail.component.ts](file:///f:/Tour/frontend/src/app/features/destinations/destination-detail/destination-detail.component.ts).
- **Tour Packages:** [packages-list.component.ts](file:///f:/Tour/frontend/src/app/features/packages/packages-list/packages-list.component.ts), [package-detail.component.ts](file:///f:/Tour/frontend/src/app/features/packages/package-detail/package-detail.component.ts).
- **Plan Trip, About & Contact:** [plan-trip.component.ts](file:///f:/Tour/frontend/src/app/features/plan-trip/plan-trip.component.ts) (all 12 months / 36 seasonal cards), [about.component.ts](file:///f:/Tour/frontend/src/app/features/about/about.component.ts), [contact.component.ts](file:///f:/Tour/frontend/src/app/features/contact/contact.component.ts).
- **Bookings, Profile & Admin:** [booking-create.component.ts](file:///f:/Tour/frontend/src/app/features/booking/booking-create/booking-create.component.ts), [my-bookings.component.ts](file:///f:/Tour/frontend/src/app/features/profile/my-bookings/my-bookings.component.ts), [user-profile.component.ts](file:///f:/Tour/frontend/src/app/features/profile/user-profile/user-profile.component.ts), [admin-destinations.component.ts](file:///f:/Tour/frontend/src/app/features/admin/admin-destinations/admin-destinations.component.ts), [admin-packages.component.ts](file:///f:/Tour/frontend/src/app/features/admin/admin-packages/admin-packages.component.ts).

## Verification Results

- **Angular Production Build (`npm --prefix frontend run build`):** Exited with code 0 after final edit.
- **Backend Test Suite (`npm run test:backend`):** 29 / 29 tests passed.
- **Live HTTP Asset Verification (74 files across `:5000` and `:4200`):** 74 / 74 returned HTTP 200 OK; 0 broken URLs on backend or frontend.
- **Live Headless Edge Audit (28 routes + fallback test):**
  - 0 console/runtime errors
  - 0 unexpected network failures (only the deliberate `non-existent-test-image.jpg` placeholder trigger)
  - 72 / 72 unique rendered destination card images across all 9 category pages (0 broken images)
  - Zero horizontal overflow across Desktop (`1280x900`), Tablet (`768x1024`), and Mobile (`390x844`)
  - Missing-image fallback confirmed to load `/assets/destinations/placeholder.svg` (`naturalWidth: 800`)
