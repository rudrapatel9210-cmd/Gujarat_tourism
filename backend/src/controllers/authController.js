const crypto = require('crypto');
const { signJwt, hashPassword, getJwtSecret } = require('../utils/cryptoUtil');
const User = require('../models/User');
const PendingRegistration = require('../models/PendingRegistration');
const { generateOtp, computeOtpVerifier, verifyOtpVerifier, maskEmail } = require('../utils/otpUtil');
const { sendOtpEmail } = require('../services/emailService');
const { verifyGoogleIdToken } = require('../services/googleAuthService');

const generateToken = (id) => {
  return signJwt(
    { id },
    getJwtSecret(),
    7 * 24 * 3600 // 7 days
  );
};

// @desc    Register user (Step 1: Initiate pending registration & dispatch OTP)
// @route   POST /api/v1/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    const normalizedEmail = String(email).toLowerCase().trim();

    // 1. Check if user already exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists. Please sign in.'
      });
    }

    // 2. Generate secure 6-digit OTP and HMAC verifier
    const otp = generateOtp();
    const otpVerifier = computeOtpVerifier(otp);
    const ttlMinutes = parseInt(process.env.OTP_TTL_MINUTES || '5', 10);
    const otpExpiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);

    // 3. Hash password securely (PBKDF2) - plaintext password is NEVER stored
    const passwordHash = hashPassword(password);

    // 4. Upsert pending registration record
    await PendingRegistration.findOneAndUpdate(
      { normalizedEmail },
      {
        name: name.trim(),
        passwordHash,
        phone: phone ? phone.trim() : '',
        otpVerifier,
        otpExpiresAt,
        failedAttempts: 0,
        resendCount: 0,
        lastSentAt: new Date()
      },
      { upsert: true, new: true, runValidators: true }
    );

    // 5. Dispatch branded verification email (never report fake success if delivery fails)
    const emailDispatched = await dispatchOtpOrFail(res, {
      to: normalizedEmail,
      name: name.trim(),
      otp,
      ttlMinutes,
      devLabel: 'OTP'
    });
    if (!emailDispatched) return;

    res.status(200).json({
      success: true,
      message: 'Verification code sent to your email address.',
      email: maskEmail(normalizedEmail),
      rawEmail: normalizedEmail,
      pendingVerification: true,
      expiresInMinutes: ttlMinutes
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Verify OTP and activate/create user account
// @route   POST /api/v1/auth/verify-email
// @access  Public
exports.verifyEmail = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const normalizedEmail = String(email).toLowerCase().trim();
    const candidateOtp = String(otp).trim();

    // 1. Locate pending registration
    const pending = await PendingRegistration.findOne({ normalizedEmail }).select(
      '+passwordHash +otpVerifier'
    );

    if (!pending) {
      return res.status(400).json({
        success: false,
        message: 'No pending registration found or verification session has expired. Please register again.',
        code: 'PENDING_NOT_FOUND'
      });
    }

    // 2. Expiry check
    if (new Date() > pending.otpExpiresAt) {
      return res.status(400).json({
        success: false,
        message: 'Verification code has expired. Please click Resend Code to receive a new one.',
        code: 'OTP_EXPIRED'
      });
    }

    // 3. Attempt threshold check
    if (pending.failedAttempts >= pending.maxAttempts) {
      return res.status(429).json({
        success: false,
        message: 'Maximum verification attempts exceeded. Please request a new verification code.',
        code: 'MAX_ATTEMPTS_EXCEEDED'
      });
    }

    // 4. Constant-time HMAC comparison
    const isMatch = verifyOtpVerifier(candidateOtp, pending.otpVerifier);

    if (!isMatch) {
      pending.failedAttempts += 1;
      await pending.save();
      const remainingAttempts = Math.max(0, pending.maxAttempts - pending.failedAttempts);

      return res.status(400).json({
        success: false,
        message: remainingAttempts > 0
          ? `Invalid verification code. You have ${remainingAttempts} attempt(s) remaining.`
          : 'Invalid verification code. Maximum attempts reached. Please request a new code.',
        remainingAttempts,
        code: 'INVALID_OTP'
      });
    }

    // 5. Prevent duplicate accounts from concurrent requests
    let user = await User.findOne({ email: normalizedEmail });
    if (user) {
      await PendingRegistration.deleteOne({ _id: pending._id });
      return res.status(400).json({
        success: false,
        message: 'An account with this email address is already active. Please sign in.'
      });
    }

    // 6. Create active verified user
    user = await User.create({
      name: pending.name,
      email: pending.normalizedEmail,
      password: pending.passwordHash,
      phone: pending.phone || '',
      role: 'customer',
      isVerified: true
    });

    // 7. Cleanup pending registration
    await PendingRegistration.deleteOne({ _id: pending._id });

    // 8. Generate auth token and respond
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Email verified successfully! Your Gujarat Tourism account is ready.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        avatar: user.avatar,
        isVerified: user.isVerified
      }
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists. Please sign in.'
      });
    }
    next(err);
  }
};

// @desc    Resend OTP with cooldown
// @route   POST /api/v1/auth/resend-otp
// @access  Public
exports.resendOtp = async (req, res, next) => {
  try {
    const { email } = req.body;
    const normalizedEmail = String(email).toLowerCase().trim();

    const pending = await PendingRegistration.findOne({ normalizedEmail }).select(
      '+passwordHash +otpVerifier'
    );

    if (!pending) {
      return res.status(404).json({
        success: false,
        message: 'No pending registration found for this email address. Please register.'
      });
    }

    // Enforce 60-second cooldown
    const COOLDOWN_SECONDS = 60;
    const elapsedSeconds = Math.floor((Date.now() - new Date(pending.lastSentAt).getTime()) / 1000);
    if (elapsedSeconds < COOLDOWN_SECONDS) {
      const waitSeconds = COOLDOWN_SECONDS - elapsedSeconds;
      return res.status(429).json({
        success: false,
        message: `Please wait ${waitSeconds} second(s) before requesting a new code.`,
        retryAfterSeconds: waitSeconds,
        code: 'COOLDOWN_ACTIVE'
      });
    }

    // Enforce max resends per registration attempt (max 5)
    if (pending.resendCount >= 5) {
      return res.status(429).json({
        success: false,
        message: 'Maximum code resends exceeded for this session. Please start registration again.',
        code: 'MAX_RESENDS_EXCEEDED'
      });
    }

    // Generate new OTP & verifier (supersedes and invalidates old OTP)
    const newOtp = generateOtp();
    const newVerifier = computeOtpVerifier(newOtp);
    const ttlMinutes = parseInt(process.env.OTP_TTL_MINUTES || '5', 10);
    const newExpiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);

    // Send new branded email before committing cooldown/resend counter so failed sends never lock out retries
    const emailDispatched = await dispatchOtpOrFail(res, {
      to: normalizedEmail,
      name: pending.name,
      otp: newOtp,
      ttlMinutes,
      devLabel: 'Resent OTP'
    });
    if (!emailDispatched) return;

    pending.otpVerifier = newVerifier;
    pending.otpExpiresAt = newExpiresAt;
    pending.failedAttempts = 0;
    pending.resendCount += 1;
    pending.lastSentAt = new Date();
    await pending.save();

    res.status(200).json({
      success: true,
      message: 'A fresh verification code has been dispatched to your email address.',
      email: maskEmail(normalizedEmail),
      rawEmail: normalizedEmail,
      expiresInMinutes: ttlMinutes
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get status of pending verification session
// @route   GET /api/v1/auth/verification-status
// @access  Public
/**
 * Dispatch OTP verification email and fail explicitly if email delivery fails.
 * In non-production dev mode without SMTP credentials, logs the OTP to console.
 */
async function dispatchOtpOrFail(res, { to, name, otp, ttlMinutes, devLabel }) {
  try {
    const mailResult = await sendOtpEmail({ to, name, otp, ttlMinutes });
    if (mailResult && !mailResult.delivered) {
      if (process.env.NODE_ENV === 'production') {
        res.status(503).json({
          success: false,
          code: 'EMAIL_DELIVERY_FAILED',
          message:
            'Unable to send verification code email right now. Please try again shortly or contact support.'
        });
        return false;
      }

      console.log(`\n========================================================`);
      console.log(`[DEV MODE] 📬 Real SMTP is not yet configured in backend/.env.`);
      console.log(`[DEV MODE] ${devLabel} for ${to}: ${otp}`);
      console.log(`========================================================\n`);
    }
    return true;
  } catch (mailError) {
    console.error(
      `[AuthController] Failed to dispatch ${devLabel} email to ${to}:`,
      mailError.message
    );
    res.status(mailError.statusCode || 503).json({
      success: false,
      code: mailError.code || 'EMAIL_DELIVERY_FAILED',
      message:
        process.env.NODE_ENV === 'production'
          ? 'Unable to send the verification code email right now. Please verify your email address or try again shortly.'
          : `Failed to send verification email: ${mailError.message}`
    });
    return false;
  }
}

exports.getVerificationStatus = async (req, res, next) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Email query parameter is required.' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const pending = await PendingRegistration.findOne({ normalizedEmail });

    if (!pending) {
      return res.json({
        success: true,
        hasPending: false,
        message: 'No pending registration.'
      });
    }

    const now = Date.now();
    const isExpired = now > new Date(pending.otpExpiresAt).getTime();
    const remainingSeconds = Math.max(
      0,
      Math.floor((new Date(pending.otpExpiresAt).getTime() - now) / 1000)
    );
    const elapsedSinceSent = Math.floor((now - new Date(pending.lastSentAt).getTime()) / 1000);
    const resendCooldownSeconds = Math.max(0, 60 - elapsedSinceSent);

    res.json({
      success: true,
      hasPending: true,
      isExpired,
      remainingSeconds,
      resendCooldownSeconds,
      maskedEmail: maskEmail(normalizedEmail),
      failedAttempts: pending.failedAttempts,
      maxAttempts: pending.maxAttempts
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Login user
// @route   POST /api/v1/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.'
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    const isMatch = user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    // Require email verification
    if (user.isVerified === false) {
      return res.status(403).json({
        success: false,
        message: 'Your email address is not verified. Please complete OTP verification.',
        email: user.email,
        requiresVerification: true
      });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        avatar: user.avatar,
        isVerified: user.isVerified
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get current user profile
// @route   GET /api/v1/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        address: user.address,
        avatar: user.avatar,
        isVerified: user.isVerified,
        createdAt: user.createdAt
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update user profile
// @route   PUT /api/v1/auth/profile
// @access  Private
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, phone, address, avatar } = req.body;
    const updateData = {};
    if (name) updateData.name = name.trim();
    if (phone !== undefined) updateData.phone = phone.trim();
    if (address) updateData.address = address;
    if (avatar !== undefined) updateData.avatar = avatar;

    const user = await User.findByIdAndUpdate(req.user.id, updateData, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        address: user.address,
        avatar: user.avatar,
        isVerified: user.isVerified
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Change password
// @route   PUT /api/v1/auth/change-password
// @access  Private
exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password and new password are required.'
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long.'
      });
    }

    const user = await User.findById(req.user.id).select('+password');
    const isMatch = user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password does not match.'
      });
    }

    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Password changed successfully.'
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Forgot password
// @route   POST /api/v1/auth/forgot-password
// @access  Public
exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Please provide an email address.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.json({
        success: true,
        message: 'If a matching account exists, a password reset token has been generated.'
      });
    }

    const resetToken = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.resetPasswordExpires = Date.now() + 30 * 60 * 1000;
    await user.save({ validateBeforeSave: false });

    res.json({
      success: true,
      message: 'Password reset token generated.',
      resetToken
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Reset password
// @route   POST /api/v1/auth/reset-password
// @access  Public
exports.resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Reset token and new password are required.'
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.'
      });
    }

    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Reset token is invalid or has expired.'
      });
    }

    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({
      success: true,
      message: 'Password has been reset successfully. You can now log in.'
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Authenticate with Google OAuth ID Token
// @route   POST /api/v1/auth/google
// @access  Public
exports.googleLogin = async (req, res, next) => {
  try {
    const { idToken } = req.body || {};
    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: 'Google ID token is required.'
      });
    }

    // 1. Verify token with Google
    let googleUser;
    try {
      googleUser = await verifyGoogleIdToken(idToken);
    } catch (verifyErr) {
      return res.status(401).json({
        success: false,
        message: verifyErr.message || 'Google token verification failed.'
      });
    }

    const { googleId, email, name, avatar } = googleUser;

    // 2. Locate or create user by googleId or email
    let user = await User.findOne({
      $or: [{ googleId }, { email }]
    });

    if (user) {
      let needsSave = false;
      if (!user.googleId) {
        user.googleId = googleId;
        needsSave = true;
      }
      if (!user.avatar && avatar) {
        user.avatar = avatar;
        needsSave = true;
      }
      if (!user.isVerified) {
        user.isVerified = true;
        needsSave = true;
      }
      if (needsSave) {
        await user.save();
      }
    } else {
      user = await User.create({
        name,
        email,
        googleId,
        authProvider: 'google',
        avatar,
        role: 'customer',
        isVerified: true
      });
    }

    // 3. Issue standard application JWT
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Google authentication successful.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        avatar: user.avatar,
        isVerified: user.isVerified
      }
    });
  } catch (err) {
    next(err);
  }
};
