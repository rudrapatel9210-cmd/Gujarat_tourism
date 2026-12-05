const mongoose = require('mongoose');

const pendingRegistrationSchema = new mongoose.Schema(
  {
    normalizedEmail: {
      type: String,
      required: [true, 'Normalized email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    passwordHash: {
      type: String,
      required: [true, 'Password hash is required'],
      select: false
    },
    phone: {
      type: String,
      trim: true,
      default: ''
    },
    otpVerifier: {
      type: String,
      required: true,
      select: false
    },
    otpExpiresAt: {
      type: Date,
      required: true
    },
    failedAttempts: {
      type: Number,
      default: 0
    },
    maxAttempts: {
      type: Number,
      default: 5
    },
    resendCount: {
      type: Number,
      default: 0
    },
    lastSentAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// TTL index to automatically clean up expired registrations after 2 hours
pendingRegistrationSchema.index({ otpExpiresAt: 1 }, { expireAfterSeconds: 7200 });

module.exports = mongoose.model('PendingRegistration', pendingRegistrationSchema);
