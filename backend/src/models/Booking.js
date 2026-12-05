const mongoose = require('mongoose');

const travellerSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 1, max: 120 },
  gender: { type: String, required: true, enum: ['Male', 'Female', 'Other'] },
  idProofType: { type: String, default: 'Aadhaar / Passport' },
  idProofNumber: { type: String, default: '' }
});

const bookingSchema = new mongoose.Schema(
  {
    bookingReference: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    package: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Package',
      required: true
    },
    packageSnapshot: {
      name: { type: String, required: true },
      slug: { type: String, required: true },
      durationText: { type: String, required: true },
      category: { type: String, required: true },
      image: { type: String, default: '' },
      accommodationTier: {
        type: String,
        enum: ['budget', 'threeStar', 'fourStar'],
        default: 'threeStar'
      },
      hotelType: { type: String, default: '' },
      unitPrice: { type: Number, required: true }
    },
    travelDate: {
      type: Date,
      required: [true, 'Travel date is required']
    },
    travellers: [travellerSchema],
    travellerCount: {
      type: Number,
      required: true,
      min: 1
    },
    contactInfo: {
      contactName: { type: String, required: true },
      contactEmail: { type: String, required: true },
      contactPhone: { type: String, required: true }
    },
    specialRequests: {
      type: String,
      default: ''
    },
    subtotal: {
      type: Number,
      required: true
    },
    taxAmount: {
      type: Number,
      default: 0 // e.g. 5% GST
    },
    totalAmount: {
      type: Number,
      required: true
    },
    bookingStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed', 'rejected'],
      default: 'confirmed'
    },
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'paid', 'refunded', 'failed'],
      default: 'unpaid'
    },
    paymentDetails: {
      provider: { type: String, default: 'Razorpay' },
      orderId: { type: String, default: '' },
      paymentId: { type: String, default: '' },
      signature: { type: String, default: '' },
      paidAt: { type: Date }
    },
    cancellation: {
      isCancelled: { type: Boolean, default: false },
      cancelledAt: { type: Date },
      reason: { type: String, default: '' },
      deductionPercentage: { type: Number, default: 20 },
      deductionAmount: { type: Number, default: 0 },
      eligibleRefundAmount: { type: Number, default: 0 },
      refundStatus: {
        type: String,
        enum: ['not_applicable', 'pending_approval', 'processed', 'declined'],
        default: 'not_applicable'
      }
    }
  },
  {
    timestamps: true
  }
);

bookingSchema.index({ user: 1, createdAt: -1 });
bookingSchema.index({ bookingStatus: 1, paymentStatus: 1 });

module.exports = mongoose.model('Booking', bookingSchema);
