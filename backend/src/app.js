const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const apiRoutes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

let compression = null;
let helmet = null;
try {
  compression = require('compression');
} catch {}
try {
  helmet = require('helmet');
} catch {}

const app = express();

// Trust first proxy hop in cloud environments (Render, Railway, Nginx, etc.)
app.set('trust proxy', 1);

// Response compression & production security headers
if (compression) {
  app.use(compression());
}
if (helmet) {
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
      crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' }
    })
  );
} else {
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    next();
  });
}

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

const frontendDistPath = path.join(__dirname, '../../frontend/dist/frontend/browser');
const frontendIndexPath = path.join(frontendDistPath, 'index.html');
const publicAssetsPath = path.join(__dirname, '../../frontend/public/assets');
const shouldServeFrontend =
  (process.env.NODE_ENV === 'production' || process.env.SERVE_FRONTEND === 'true') &&
  process.env.NODE_ENV !== 'test' &&
  fs.existsSync(frontendIndexPath);

// Serve local/static destination assets
app.use('/assets', express.static(publicAssetsPath, { maxAge: '7d' }));

// CORS configuration supporting comma-separated origins + same-origin monolith deploys
const configuredOrigins = [
  ...(process.env.CORS_ORIGIN || '').split(','),
  process.env.FRONTEND_URL || ''
]
  .map((o) => o.trim().replace(/\/$/, ''))
  .filter(Boolean);

const devOrigins = ['http://localhost:4200', 'http://127.0.0.1:4200'];

app.use((req, res, next) => {
  const sameHostOrigin = req.get('host') ? `${req.protocol}://${req.get('host')}` : '';
  return cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      const cleanOrigin = origin.replace(/\/$/, '');
      if (cleanOrigin === sameHostOrigin || configuredOrigins.includes(cleanOrigin)) {
        return callback(null, true);
      }
      if (
        process.env.NODE_ENV !== 'production' &&
        (devOrigins.includes(cleanOrigin) || cleanOrigin.startsWith('http://localhost:'))
      ) {
        return callback(null, true);
      }
      return callback(new Error(`CORS policy blocked origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
  })(req, res, next);
});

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

function resolveFrontendUrl(req) {
  if (shouldServeFrontend && req.get('host')) {
    return `${req.protocol}://${req.get('host')}`;
  }
  return configuredOrigins[0] || 'http://localhost:4200';
}

// API Root greeting handler
const apiRootInfo = (req, res) => {
  const frontendUrl = resolveFrontendUrl(req);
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

app.get(['/api', '/api/', '/api/v1', '/api/v1/'], apiRootInfo);

// API Root mount
app.use('/api/v1', apiRoutes);
app.use('/api', apiRoutes);

// Handle 404 for unknown API routes before SPA fallback
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint ${req.originalUrl} not found.`
  });
});

if (shouldServeFrontend) {
  // Serve compiled Angular bundle static assets
  app.use(
    express.static(frontendDistPath, {
      maxAge: '7d',
      index: false
    })
  );

  // Admin convenience redirect in monolith mode or external origin
  app.get('/admin', (req, res) => {
    res.redirect('/admin/dashboard');
  });

  // Angular SPA history fallback (Express 4 & 5 compatible)
  app.use((req, res, next) => {
    if ((req.method !== 'GET' && req.method !== 'HEAD') || req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(frontendIndexPath);
  });
} else {
  // API-only mode root greeting
  app.get('/', (req, res) => {
    const frontendUrl = resolveFrontendUrl(req);
    res.json({
      message: 'Welcome to the Official Gujarat Tourism Web Services API',
      documentation: '/api/v1/health',
      adminPortal: `${frontendUrl}/admin/dashboard`,
      frontend: frontendUrl,
      version: '1.0.0'
    });
  });

  // Admin shortcut redirect to configured frontend admin console
  app.get('/admin', (req, res) => {
    res.redirect(`${resolveFrontendUrl(req)}/admin/dashboard`);
  });
}

// Centralized error handler
app.use(errorHandler);

module.exports = app;
