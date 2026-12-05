require('../src/utils/envLoader');
const { connectDB, disconnectDB } = require('../src/config/db');
const Category = require('../src/models/Category');
const Destination = require('../src/models/Destination');
const categoriesData = require('./data/categoriesData');
const destinationsData = require('./data/destinationsData');

const seedDestinations = async () => {
  try {
    console.log('=====================================================');
    console.log(' Gujarat Tourism 72 Destinations & 9 Categories Seeder');
    console.log('=====================================================');
    console.log('[Seed] Connecting to MongoDB...');
    await connectDB();

    // 1. Seed Categories
    console.log(`\n[Seed] Upserting ${categoriesData.length} official categories...`);
    for (const cat of categoriesData) {
      await Category.findOneAndUpdate(
        { slug: cat.slug },
        cat,
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      console.log(`  ✓ Category: "${cat.name}" (${cat.slug})`);
    }

    // 2. Seed Destinations
    console.log(`\n[Seed] Upserting ${destinationsData.length} destinations across 9 categories...`);
    let count = 0;
    for (const dest of destinationsData) {
      const existing = await Destination.findOne({
        $or: [{ slug: dest.slug }, { name: dest.name }]
      });
      if (existing) {
        Object.assign(existing, dest);
        await existing.save();
      } else {
        await Destination.create(dest);
      }
      count++;
    }
    console.log(`  ✓ Successfully upserted ${count} destinations without duplicates!`);

    // 3. Verification & Counts
    console.log('\n=====================================================');
    console.log(' CATEGORY DESTINATION AUDIT');
    console.log('=====================================================');
    const categories = await Category.find().sort({ displayOrder: 1 });
    let totalVerified = 0;

    for (const cat of categories) {
      const destCount = await Destination.countDocuments({
        $or: [{ category: cat.name }, { categorySlug: cat.slug }]
      });
      totalVerified += destCount;
      const statusIcon = destCount === 8 ? '✅ [8/8]' : `⚠️ [${destCount}/8]`;
      console.log(` ${statusIcon} ${cat.displayOrder}. ${cat.name} (${cat.slug})`);
    }

    const grandTotal = await Destination.countDocuments();
    console.log('-----------------------------------------------------');
    console.log(` Total Destinations in Database: ${grandTotal}`);
    console.log(` Total Verified in 9 Categories: ${totalVerified}`);
    console.log('=====================================================\n');

    await disconnectDB();
    console.log('[Seed] Database disconnected successfully.');
    process.exit(0);
  } catch (error) {
    console.error('[Seed] Error during seeding:', error);
    try {
      await disconnectDB();
    } catch (_) {}
    process.exit(1);
  }
};

seedDestinations();
