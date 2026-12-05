const Destination = require('../models/Destination');

// Helper to slugify category names
const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

// @desc    Get all destinations with search, filter, sort & pagination
// @route   GET /api/v1/destinations
// @access  Public
exports.getDestinations = async (req, res, next) => {
  try {
    const { search, category, categorySlug, region, featured, sort, page = 1, limit = 12 } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { tagline: { $regex: search, $options: 'i' } },
        { shortDescription: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { detailedDescription: { $regex: search, $options: 'i' } },
        { 'location.district': { $regex: search, $options: 'i' } },
        { mainAttractions: { $regex: search, $options: 'i' } },
        { highlights: { $regex: search, $options: 'i' } },
        { historyOrGeography: { $regex: search, $options: 'i' } },
        { nearbyDestinations: { $regex: search, $options: 'i' } }
      ];
    }

    if (category && category !== 'All') {
      // Support matching by name or normalized slug
      const catSlug = slugify(category);
      query.$or = [
        ...(query.$or || []),
        { category: category },
        { categorySlug: category },
        { categorySlug: catSlug }
      ];
    } else if (categorySlug && categorySlug !== 'all') {
      query.$or = [
        ...(query.$or || []),
        { categorySlug: categorySlug },
        { categorySlug: slugify(categorySlug) }
      ];
    }

    if (region && region !== 'All') {
      query.region = region;
    }

    if (featured !== undefined) {
      query.featured = featured === 'true';
    }

    let sortOption = { rating: -1, createdAt: -1 };
    if (sort === 'name_asc') sortOption = { name: 1 };
    if (sort === 'name_desc') sortOption = { name: -1 };
    if (sort === 'rating_desc') sortOption = { rating: -1 };
    if (sort === 'newest') sortOption = { createdAt: -1 };

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, Math.min(200, parseInt(limit, 10)));
    const skip = (pageNum - 1) * limitNum;

    const [destinations, total] = await Promise.all([
      Destination.find(query).sort(sortOption).skip(skip).limit(limitNum),
      Destination.countDocuments(query)
    ]);

    res.json({
      success: true,
      count: destinations.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      destinations
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get featured destinations for homepage
// @route   GET /api/v1/destinations/featured
// @access  Public
exports.getFeaturedDestinations = async (req, res, next) => {
  try {
    const destinations = await Destination.find({ featured: true }).limit(8);
    res.json({
      success: true,
      count: destinations.length,
      destinations
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get destination categories summary
// @route   GET /api/v1/destinations/categories
// @access  Public
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Destination.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          categorySlug: { $first: '$categorySlug' },
          sampleImage: { $first: { $arrayElemAt: ['$images.url', 0] } }
        }
      },
      {
        $project: {
          name: '$_id',
          count: 1,
          categorySlug: { $ifNull: ['$categorySlug', ''] },
          sampleImage: 1,
          _id: 0
        }
      },
      { $sort: { name: 1 } }
    ]);

    res.json({
      success: true,
      categories
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single destination by slug or id
// @route   GET /api/v1/destinations/:idOrSlug
// @access  Public
exports.getDestination = async (req, res, next) => {
  try {
    const { idOrSlug } = req.params;
    let destination;

    if (idOrSlug.match(/^[0-9a-fA-F]{24}$/)) {
      destination = await Destination.findById(idOrSlug);
    } else {
      destination = await Destination.findOne({ slug: idOrSlug });
    }

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found'
      });
    }

    res.json({
      success: true,
      destination
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create destination (Admin)
// @route   POST /api/v1/destinations
// @access  Private/Admin
exports.createDestination = async (req, res, next) => {
  try {
    const slug = req.body.slug || slugify(req.body.name);
    const categorySlug = req.body.categorySlug || slugify(req.body.category || '');
    const shortDescription = req.body.shortDescription || req.body.tagline || '';
    const detailedDescription = req.body.detailedDescription || req.body.description || '';

    const destination = await Destination.create({
      ...req.body,
      slug,
      categorySlug,
      shortDescription,
      detailedDescription
    });

    res.status(201).json({
      success: true,
      destination
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update destination (Admin)
// @route   PUT /api/v1/destinations/:id
// @access  Private/Admin
exports.updateDestination = async (req, res, next) => {
  try {
    if (req.body.category && !req.body.categorySlug) {
      req.body.categorySlug = slugify(req.body.category);
    }
    if (req.body.tagline && !req.body.shortDescription) {
      req.body.shortDescription = req.body.tagline;
    }
    if (req.body.description && !req.body.detailedDescription) {
      req.body.detailedDescription = req.body.description;
    }

    const destination = await Destination.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }

    res.json({
      success: true,
      destination
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete destination (Admin)
// @route   DELETE /api/v1/destinations/:id
// @access  Private/Admin
exports.deleteDestination = async (req, res, next) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }
    res.json({
      success: true,
      message: 'Destination deleted successfully'
    });
  } catch (err) {
    next(err);
  }
};
