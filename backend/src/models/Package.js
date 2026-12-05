const mongoose = require('mongoose');

const itineraryDaySchema = new mongoose.Schema({
  day: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  meals: { type: String, default: 'Breakfast included' },
  stay: { type: String, default: 'Hotel accommodation' }
});

const packageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Package name is required'],
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Heritage Sites',
        'Religious Sites',
        'Flora and Fauna',
        'Beaches',
        'Sanctuaries',
        'Weekend Getaways',
        'Museums',
        'Wellness Tourism',
        'UNESCO World Heritage',
        'Indus Valley Civilization',
        'Golden Triangle of Gujarat'
      ]
    },
    durationDays: {
      type: Number,
      required: true,
      min: 1
    },
    durationNights: {
      type: Number,
      required: true,
      min: 0
    },
    durationText: {
      type: String,
      required: true // e.g. "5 Days / 4 Nights"
    },
    price: {
      type: Number,
      required: true, // Base price for standard/budget
      min: 0
    },
    accommodationTiers: {
      budget: {
        price: { type: Number, required: true },
        hotelType: { type: String, default: 'Comfort Standard 2-Star / Guest House' }
      },
      threeStar: {
        price: { type: Number, required: true },
        hotelType: { type: String, default: '3-Star Premium Deluxe Hotels' }
      },
      fourStar: {
        price: { type: Number, required: true },
        hotelType: { type: String, default: '4-Star Luxury Heritage Resorts / Palaces' }
      }
    },
    description: {
      type: String,
      required: true
    },
    highlights: [{ type: String }],
    itinerary: [itineraryDaySchema],
    inclusions: [{ type: String }],
    exclusions: [{ type: String }],
    images: [{ type: String }],
    featured: {
      type: Boolean,
      default: false
    },
    availability: {
      type: Boolean,
      default: true
    },
    maxGroupSize: {
      type: Number,
      default: 20
    },
    rating: {
      type: Number,
      default: 4.9,
      min: 1,
      max: 5
    },
    cancellationPolicy: {
      type: String,
      default: 'Full refund if cancelled at least 7 days before departure. Cancellations within 7 days are subject to a 20% deduction fee as per booking terms.'
    }
  },
  {
    timestamps: true
  }
);

packageSchema.index({ category: 1, availability: 1, featured: 1 });
packageSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Package', packageSchema);
