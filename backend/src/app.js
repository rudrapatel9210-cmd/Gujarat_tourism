const express = require('express');
const path = require('path');
const cors = require('cors');
const apiRoutes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Security headers middleware
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve local public assets (e.g. /assets/destinations/rani-ki-vav.jpg)
app.use('/assets', express.static(path.join(__dirname, '../../frontend/public/assets')));

// CORS configuration
const allowedOrigins = [
  'http://localhost:4200',
  'http://127.0.0.1:4200',
  process.env.CORS_ORIGIN
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin) || origin.startsWith('http://localhost:')) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
  })
);

// Logging in non-test environment
if (process.env.NODE_ENV !== 'test') {
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      console.log(`[API] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
    });
    next();
  });
}

// API Root greeting handler
const apiRootInfo = (req, res) => {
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

app.get(['/api', '/api/', '/api/v1', '/api/v1/'], apiRootInfo);

// API Root mount
app.use('/api/v1', apiRoutes);
app.use('/api', apiRoutes);

// Root greeting
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Official Gujarat Tourism Web Services API',
    documentation: '/api/v1/health',
    adminPortal: 'http://localhost:4200/admin/dashboard',
    frontend: 'http://localhost:4200',
    version: '1.0.0'
  });
});

// Admin shortcut redirect to frontend admin console
app.get('/admin', (req, res) => {
  res.redirect('http://localhost:4200/admin/dashboard');
});

// Handle 404 for unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint ${req.originalUrl} not found.`
  });
});

// Centralized error handler
app.use(errorHandler);

module.exports = app;
