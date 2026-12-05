const Category = require('../models/Category');
const Destination = require('../models/Destination');

// @desc    Get all categories with destination counts
// @route   GET /api/v1/categories
// @access  Public
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ displayOrder: 1, name: 1 });

    // Aggregate real-time destination counts per category
    const counts = await Destination.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          sampleImage: { $first: { $arrayElemAt: ['$images.url', 0] } }
        }
      }
    ]);

    const countMap = {};
    counts.forEach((c) => {
      countMap[c._id] = { count: c.count, sampleImage: c.sampleImage };
    });

    const enrichedCategories = categories.map((cat) => ({
      ...cat.toObject(),
      destinationCount: countMap[cat.name]?.count || 0,
      previewImage: countMap[cat.name]?.sampleImage || cat.heroImage
    }));

    res.json({
      success: true,
      count: enrichedCategories.length,
      categories: enrichedCategories
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single category by slug with all its destinations
// @route   GET /api/v1/categories/:slug
// @access  Public
exports.getCategory = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const category = await Category.findOne({ slug });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: `Category '${slug}' not found`
      });
    }

    // Fetch destinations belonging to this category
    const destinations = await Destination.find({
      $or: [{ category: category.name }, { categorySlug: category.slug }]
    }).sort({ rating: -1, name: 1 });

    res.json({
      success: true,
      category,
      destinationCount: destinations.length,
      destinations
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create category (Admin)
// @route   POST /api/v1/categories
// @access  Private/Admin
exports.createCategory = async (req, res, next) => {
  try {
    const slug = req.body.slug || req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const category = await Category.create({ ...req.body, slug });
    res.status(201).json({
      success: true,
      category
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update category (Admin)
// @route   PUT /api/v1/categories/:id
// @access  Private/Admin
exports.updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    res.json({
      success: true,
      category
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete category (Admin)
// @route   DELETE /api/v1/categories/:id
// @access  Private/Admin
exports.deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    res.json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (err) {
    next(err);
  }
};
