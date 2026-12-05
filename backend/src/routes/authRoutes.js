const express = require('express');
const router = express.Router();
const {
  register,
  verifyEmail,
  resendOtp,
  getVerificationStatus,
  login,
  getMe,
  updateProfile,
  changePassword,
  forgotPassword,
  resetPassword,
  googleLogin
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { authRateLimiter } = require('../middleware/rateLimiter');
const {
  registerValidator,
  verifyEmailValidator,
  resendOtpValidator,
  loginValidator,
  updateProfileValidator,
  changePasswordValidator
} = require('../validators/authValidator');

// Registration & Email OTP Verification
router.post('/register', authRateLimiter, registerValidator, validate, register);
router.post('/verify-email', authRateLimiter, verifyEmailValidator, validate, verifyEmail);
router.post('/resend-otp', authRateLimiter, resendOtpValidator, validate, resendOtp);
router.get('/verification-status', getVerificationStatus);

// Authentication & Profile Management
router.post('/login', loginValidator, validate, login);
router.post('/google', authRateLimiter, googleLogin);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfileValidator, validate, updateProfile);
router.put('/change-password', protect, changePasswordValidator, validate, changePassword);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

module.exports = router;
