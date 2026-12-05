const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Destination name is required'],
      trim: true,
      unique: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    tagline: {
      type: String,
      required: true,
      trim: true
    },
    shortDescription: {
      type: String,
      default: ''
    },
    description: {
      type: String,
      required: true
    },
    detailedDescription: {
      type: String,
      default: ''
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    categorySlug: {
      type: String,
      default: '',
      lowercase: true,
      trim: true
    },
    region: {
      type: String,
      default: 'Gujarat'
    },
    historyOrGeography: {
      type: String,
      default: ''
    },
    history: {
      type: String,
      default: ''
    },
    highlights: [{ type: String }],
    mainAttractions: [{ type: String }],
    suggestedActivities: [{ type: String }],
    nearbyDestinations: [{ type: String }],
    bestTimeToVisit: {
      type: String,
      default: 'October to March'
    },
    howToReach: {
      air: { type: String, default: '' },
      rail: { type: String, default: '' },
      road: { type: String, default: '' }
    },
    images: [
      {
        url: { type: String, required: true },
        caption: { type: String, default: '' },
        isPrimary: { type: Boolean, default: false }
      }
    ],
    featured: {
      type: Boolean,
      default: false
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 1,
      max: 5
    },
    location: {
      district: { type: String, default: '' },
      state: { type: String, default: 'Gujarat' },
      latitude: { type: Number, default: 0 },
      longitude: { type: Number, default: 0 }
    },
    entryFee: {
      type: String,
      default: 'Free'
    },
    timings: {
      type: String,
      default: '6:00 AM - 6:00 PM'
    }
  },
  {
    timestamps: true
  }
);

destinationSchema.index({ category: 1, categorySlug: 1 });
destinationSchema.index({ featured: 1 });
destinationSchema.index({ name: 'text', description: 'text', tagline: 'text', 'location.district': 'text' });

module.exports = mongoose.model('Destination', destinationSchema);
