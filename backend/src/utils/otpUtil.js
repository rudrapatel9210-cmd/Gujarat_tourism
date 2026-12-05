const crypto = require('crypto');

/**
 * Generate a cryptographically secure 6-digit OTP string.
 * Preserves leading zeros (e.g., '048291').
 */
function generateOtp() {
  const code = crypto.randomInt(100000, 1000000);
  return code.toString();
}

/**
 * Compute keyed HMAC verifier of the OTP using server-side secret.
 * @param {string} otp - 6-digit OTP string
 * @param {string} [secret] - Optional secret override
 */
function computeOtpVerifier(otp, secret) {
  const hmacSecret =
    secret ||
    process.env.OTP_HMAC_SECRET ||
    process.env.JWT_SECRET ||
    'gujarat_tourism_otp_default_hmac_secret_2026';
  return crypto.createHmac('sha256', hmacSecret).update(String(otp).trim()).digest('hex');
}

/**
 * Verify OTP candidate against stored verifier using constant-time comparison.
 * Prevents timing attacks.
 */
function verifyOtpVerifier(candidateOtp, storedVerifier, secret) {
  if (!candidateOtp || !storedVerifier) return false;
  const candidateVerifier = computeOtpVerifier(candidateOtp, secret);
  if (candidateVerifier.length !== storedVerifier.length) return false;
  try {
    return crypto.timingSafeEqual(
      Buffer.from(candidateVerifier, 'hex'),
      Buffer.from(storedVerifier, 'hex')
    );
  } catch {
    return false;
  }
}

/**
 * Mask an email address for safe display in UI.
 * e.g., 'aarav.mehta@example.com' -> 'aa***a@example.com'
 */
function maskEmail(email) {
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return email;
  }
  const [localPart, domain] = email.split('@');
  if (localPart.length <= 2) {
    return `${localPart[0]}***@${domain}`;
  }
  const prefix = localPart.slice(0, 2);
  const suffix = localPart.slice(-1);
  return `${prefix}${'*'.repeat(Math.min(localPart.length - 3, 5))}${suffix}@${domain}`;
}

module.exports = {
  generateOtp,
  computeOtpVerifier,
  verifyOtpVerifier,
  maskEmail
};
