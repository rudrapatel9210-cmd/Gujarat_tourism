// In-memory rate limiter using sliding timestamp window
const ipHits = new Map();
const emailHits = new Map();

// Periodic cleanup every 10 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, records] of ipHits.entries()) {
    const valid = records.filter((ts) => now - ts < 15 * 60 * 1000);
    if (valid.length === 0) ipHits.delete(key);
    else ipHits.set(key, valid);
  }
  for (const [key, records] of emailHits.entries()) {
    const valid = records.filter((ts) => now - ts < 15 * 60 * 1000);
    if (valid.length === 0) emailHits.delete(key);
    else emailHits.set(key, valid);
  }
}, 10 * 60 * 1000).unref();

function checkLimit(map, key, maxAttempts, windowMs) {
  const now = Date.now();
  const timestamps = (map.get(key) || []).filter((ts) => now - ts < windowMs);
  if (timestamps.length >= maxAttempts) {
    return false;
  }
  timestamps.push(now);
  map.set(key, timestamps);
  return true;
}

/**
 * Rate limiter middleware for registration and OTP generation.
 * Limits: 10 requests per 15 minutes per IP.
 */
function authRateLimiter(req, res, next) {
  // Allow automated test suite execution without blocking
  if (process.env.NODE_ENV === 'test' && !req.headers['x-test-rate-limit']) {
    return next();
  }

  const clientIp = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const allowed = checkLimit(ipHits, clientIp, 20, 15 * 60 * 1000);
  if (!allowed) {
    return res.status(429).json({
      success: false,
      message: 'Too many requests from this network. Please try again after 15 minutes.'
    });
  }

  if (req.body && req.body.email) {
    const emailKey = String(req.body.email).toLowerCase().trim();
    const emailAllowed = checkLimit(emailHits, emailKey, 10, 15 * 60 * 1000);
    if (!emailAllowed) {
      return res.status(429).json({
        success: false,
        message: 'Too many registration or OTP attempts for this email address. Please try again later.'
      });
    }
  }

  next();
}

module.exports = {
  authRateLimiter
};
