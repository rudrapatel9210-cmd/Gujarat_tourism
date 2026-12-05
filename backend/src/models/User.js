const mongoose = require('mongoose');
const { hashPassword, comparePassword } = require('../utils/cryptoUtil');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
      type: String,
      required: [true, 'Please provide an email address'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        'Please provide a valid email address'
      ]
    },
    password: {
      type: String,
      required: function () {
        return !this.googleId;
      },
      minlength: [6, 'Password must be at least 6 characters'],
      select: false
    },
    googleId: {
      type: String,
      sparse: true,
      index: true
    },
    authProvider: {
      type: String,
      enum: ['local', 'google'],
      default: 'local'
    },
    role: {
      type: String,
      enum: ['customer', 'admin'],
      default: 'customer'
    },
    phone: {
      type: String,
      trim: true,
      default: ''
    },
    address: {
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      pincode: { type: String, default: '' },
      country: { type: String, default: 'India' }
    },
    avatar: {
      type: String,
      default: ''
    },
    isVerified: {
      type: Boolean,
      default: true
    },
    resetPasswordToken: String,
    resetPasswordExpires: Date
  },
  {
    timestamps: true
  }
);

// Hash password before save
userSchema.pre('save', function () {
  if (!this.password || !this.isModified('password')) return;
  // If password is already in PBKDF2 salt:hash format, do not double-hash
  if (typeof this.password === 'string' && this.password.includes(':') && this.password.split(':').length === 2) {
    return;
  }
  this.password = hashPassword(this.password);
});

// Compare password method
userSchema.methods.comparePassword = function (candidatePassword) {
  if (!this.password) return false;
  return comparePassword(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
