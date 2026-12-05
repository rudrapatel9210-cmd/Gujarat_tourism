function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const trimmed = email.trim();
  if (trimmed.includes('..') || trimmed.startsWith('.') || trimmed.endsWith('.')) return false;
  const parts = trimmed.split('@');
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || !domain) return false;
  if (!domain.includes('.') || domain.startsWith('.') || domain.endsWith('.')) return false;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(trimmed);
}

const OTP_REGEX = /^\d{6}$/;

function registerValidator(req, res, next) {
  const { name, email, password, confirmPassword } = req.body || {};

  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Full name is required.'
    });
  }

  if (name.trim().length < 2 || name.trim().length > 100) {
    return res.status(400).json({
      success: false,
      message: 'Name must be between 2 and 100 characters.'
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.'
    });
  }

  if (!password || typeof password !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Password is required.'
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters long.'
    });
  }

  if (confirmPassword !== undefined && confirmPassword !== password) {
    return res.status(400).json({
      success: false,
      message: 'Passwords do not match.'
    });
  }

  next();
}

function verifyEmailValidator(req, res, next) {
  const { email, otp } = req.body || {};

  if (!isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'A valid email address is required for verification.'
    });
  }

  if (!otp || typeof otp !== 'string' || !OTP_REGEX.test(otp.trim())) {
    return res.status(400).json({
      success: false,
      message: 'A valid 6-digit verification code (numeric) is required.'
    });
  }

  next();
}

function resendOtpValidator(req, res, next) {
  const { email } = req.body || {};

  if (!isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'A valid email address is required to resend verification code.'
    });
  }

  next();
}

function loginValidator(req, res, next) {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide both email and password.'
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.'
    });
  }

  next();
}

const pass = (req, res, next) => next();

module.exports = {
  registerValidator,
  verifyEmailValidator,
  resendOtpValidator,
  loginValidator,
  updateProfileValidator: pass,
  changePasswordValidator: pass
};
