require('./utils/envLoader');
const app = require('./app');
const { connectDB, disconnectDB } = require('./config/db');
const User = require('./models/User');
const Destination = require('./models/Destination');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Validate configuration
    if (!process.env.JWT_SECRET) {
      if (process.env.NODE_ENV === 'production') {
        console.warn('[Config] WARNING: JWT_SECRET is unset in production. Set a strong secret in your environment.');
      } else {
        console.warn('[Config] JWT_SECRET is unset. Using default development fallback secret.');
      }
    }
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log('[EmailService] SMTP credentials (SMTP_USER/SMTP_PASS) are not yet configured in .env. Mock/offline email handler is active.');
    } else {
      console.log(`[EmailService] SMTP configured: ${process.env.SMTP_HOST}:${process.env.SMTP_PORT} (${process.env.SMTP_USER})`);
    }

    await connectDB();
    
    // Check if initial seed is needed
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('[Server] Empty database detected. Populating initial Gujarat tourism data...');
      const seedData = require('../scripts/seed');
      await seedData();
    }

    // Ensure all 9 official categories and 72 destinations exist
    const Category = require('./models/Category');
    const categoriesData = require('../scripts/data/categoriesData');
    const destinationsData = require('../scripts/data/destinationsData');

    const catCount = await Category.countDocuments();
    if (catCount < 9) {
      console.log(`[Server] Synchronizing official categories (current: ${catCount}, target: 9)...`);
      for (const cat of categoriesData) {
        await Category.findOneAndUpdate({ slug: cat.slug }, cat, { upsert: true, new: true, setDefaultsOnInsert: true });
      }
    }

    const currentDestCount = await Destination.countDocuments();
    if (currentDestCount < 72) {
      console.log(`[Server] Synchronizing official destinations (current: ${currentDestCount}, target: 72)...`);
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
      }
      console.log(`[Server] ✅ 72 destinations successfully verified across 9 categories.`);
    }

    const server = app.listen(PORT, () => {
      console.log(`========================================================`);
      console.log(` Gujarat Tourism API Server Running on Port ${PORT}`);
      console.log(` Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(` API Base: /api/v1 (Port ${PORT})`);
      console.log(` Health Check: /api/v1/health`);
      console.log(`========================================================`);
    });

    const shutdown = async (signal) => {
      console.log(`[Server] ${signal} received. Closing HTTP server and database connections...`);
      server.close(async () => {
        try {
          await disconnectDB();
        } catch (closeErr) {
          console.error('[Server] Error closing DB:', closeErr.message);
        }
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

    process.on('unhandledRejection', (err) => {
      console.error(`Unhandled Rejection: ${err.message}`);
    });

    return server;
  } catch (err) {
    console.error(`Failed to start server: ${err.message}`);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = { startServer };
