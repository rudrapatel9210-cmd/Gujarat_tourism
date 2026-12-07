const express = require('express');
const router = express.Router();
const { getDatabaseStatus } = require('../config/db');
const { getEmailDeliveryStatus } = require('../services/emailService');

const authRoutes = require('./authRoutes');
const destinationRoutes = require('./destinationRoutes');
const categoryRoutes = require('./categoryRoutes');
const packageRoutes = require('./packageRoutes');
const bookingRoutes = require('./bookingRoutes');
const adminRoutes = require('./adminRoutes');
const enquiryRoutes = require('./enquiryRoutes');
const reviewRoutes = require('./reviewRoutes');
const paymentRoutes = require('./paymentRoutes');

function resolveFrontendBase(req) {
  const configured = process.env.FRONTEND_URL || (process.env.CORS_ORIGIN || '').split(',')[0].trim();
  if (configured) return configured.replace(/\/$/, '');
  if (req && req.get && req.get('host')) {
    return `${req.protocol}://${req.get('host')}`;
  }
  return 'http://localhost:4200';
}

// API Root greeting and directory
const getApiDirectory = (req, res) => {
  const frontendUrl = resolveFrontendBase(req);
  res.json({
    success: true,
    service: 'Gujarat Tourism Official REST API Services',
    version: '1.0.0',
    status: 'ONLINE',
    adminConsoleUrl: `${frontendUrl}/admin/dashboard`,
    frontendUrl,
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
  const database = getDatabaseStatus();
  const isHealthy = database.connected || process.env.NODE_ENV === 'test';
  res.status(isHealthy ? 200 : 503).json({
    status: isHealthy ? 'OK' : 'DEGRADED',
    service: 'Gujarat Tourism REST API',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    database,
    emailDelivery: getEmailDeliveryStatus(),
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
