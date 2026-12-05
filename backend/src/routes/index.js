const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const destinationRoutes = require('./destinationRoutes');
const categoryRoutes = require('./categoryRoutes');
const packageRoutes = require('./packageRoutes');
const bookingRoutes = require('./bookingRoutes');
const adminRoutes = require('./adminRoutes');
const enquiryRoutes = require('./enquiryRoutes');
const reviewRoutes = require('./reviewRoutes');
const paymentRoutes = require('./paymentRoutes');

// API Root greeting and directory
const getApiDirectory = (req, res) => {
  res.json({
    success: true,
    service: 'Gujarat Tourism Official REST API Services',
    version: '1.0.0',
    status: 'ONLINE',
    adminConsoleUrl: 'http://localhost:4200/admin/dashboard',
    frontendUrl: 'http://localhost:4200',
    documentation: '/api/v1/health',
    endpoints: {
      auth: '/api/v1/auth',
      categories: '/api/v1/categories',
      destinations: '/api/v1/destinations',
      packages: '/api/v1/packages',
      bookings: '/api/v1/bookings',
      admin: '/api/v1/admin',
      enquiries: '/api/v1/enquiries',
      reviews: '/api/v1/reviews',
      health: '/api/v1/health'
    }
  });
};

router.get('/', getApiDirectory);
router.get('', getApiDirectory);

// Server health check
router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'Gujarat Tourism REST API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime())
  });
});

router.use('/auth', authRoutes);
router.use('/categories', categoryRoutes);
router.use('/destinations', destinationRoutes);
router.use('/packages', packageRoutes);
router.use('/bookings', bookingRoutes);
router.use('/admin', adminRoutes);
router.use('/enquiries', enquiryRoutes);
router.use('/reviews', reviewRoutes);
router.use('/payments', paymentRoutes);

module.exports = router;
