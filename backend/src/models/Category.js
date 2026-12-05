const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Category name is required'],
      unique: true,
      trim: true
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
      default: ''
    },
    description: {
      type: String,
      required: true
    },
    heroImage: {
      type: String,
      required: true
    },
    icon: {
      type: String,
      default: '🏛️'
    },
    displayOrder: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

categorySchema.index({ displayOrder: 1 });

module.exports = mongoose.model('Category', categorySchema);
