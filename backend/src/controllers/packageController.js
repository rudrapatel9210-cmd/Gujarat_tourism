const Package = require('../models/Package');

// @desc    Get all tour packages with filters, search, and pagination
// @route   GET /api/v1/packages
// @access  Public
exports.getPackages = async (req, res, next) => {
  try {
    const {
      search,
      category,
      minPrice,
      maxPrice,
      duration,
      featured,
      sort,
      page = 1,
      limit = 9
    } = req.query;

    const query = { availability: true };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { highlights: { $regex: search, $options: 'i' } }
      ];
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (duration) {
      const durDays = parseInt(duration, 10);
      if (!isNaN(durDays)) {
        if (durDays <= 3) query.durationDays = { $lte: 3 };
        else if (durDays <= 6) query.durationDays = { $gte: 4, $lte: 6 };
        else query.durationDays = { $gte: 7 };
      }
    }

    if (featured !== undefined) {
      query.featured = featured === 'true';
    }

    let sortOption = { featured: -1, createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };
    if (sort === 'duration_asc') sortOption = { durationDays: 1 };
    if (sort === 'duration_desc') sortOption = { durationDays: -1 };
    if (sort === 'rating_desc') sortOption = { rating: -1 };

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10)));
    const skip = (pageNum - 1) * limitNum;

    const [packages, total] = await Promise.all([
      Package.find(query).sort(sortOption).skip(skip).limit(limitNum),
      Package.countDocuments(query)
    ]);

    res.json({
      success: true,
      count: packages.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      packages
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get featured tour packages
// @route   GET /api/v1/packages/featured
// @access  Public
exports.getFeaturedPackages = async (req, res, next) => {
  try {
    const packages = await Package.find({ featured: true, availability: true }).limit(6);
    res.json({
      success: true,
      count: packages.length,
      packages
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single tour package by slug or id
// @route   GET /api/v1/packages/:idOrSlug
// @access  Public
exports.getPackage = async (req, res, next) => {
  try {
    const { idOrSlug } = req.params;
    let pkg;

    if (idOrSlug.match(/^[0-9a-fA-F]{24}$/)) {
      pkg = await Package.findById(idOrSlug);
    } else {
      pkg = await Package.findOne({ slug: idOrSlug });
    }

    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Tour package not found'
      });
    }

    res.json({
      success: true,
      package: pkg
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create package (Admin)
// @route   POST /api/v1/packages
// @access  Private/Admin
exports.createPackage = async (req, res, next) => {
  try {
    const slug = req.body.slug || req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const pkg = await Package.create({ ...req.body, slug });
    res.status(201).json({
      success: true,
      package: pkg
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update package (Admin)
// @route   PUT /api/v1/packages/:id
// @access  Private/Admin
exports.updatePackage = async (req, res, next) => {
  try {
    const pkg = await Package.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!pkg) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }

    res.json({
      success: true,
      package: pkg
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete package (Admin)
// @route   DELETE /api/v1/packages/:id
// @access  Private/Admin
exports.deletePackage = async (req, res, next) => {
  try {
    const pkg = await Package.findByIdAndDelete(req.params.id);
    if (!pkg) {
      return res.status(404).json({ success: false, message: 'Package not found' });
    }

    res.json({
      success: true,
      message: 'Package deleted successfully'
    });
  } catch (err) {
    next(err);
  }
};
