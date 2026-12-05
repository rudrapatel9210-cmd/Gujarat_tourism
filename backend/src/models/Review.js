const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    userName: {
      type: String,
      required: true
    },
    package: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Package'
    },
    destination: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination'
    },
    targetName: {
      type: String,
      default: 'Gujarat Tourism Experience'
    },
    rating: {
      type: Number,
      required: [true, 'Please provide a rating between 1 and 5'],
      min: 1,
      max: 5
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    comment: {
      type: String,
      required: [true, 'Please write your review comment'],
      trim: true
    },
    isApproved: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

reviewSchema.index({ package: 1, isApproved: 1 });
reviewSchema.index({ destination: 1, isApproved: 1 });

module.exports = mongoose.model('Review', reviewSchema);
