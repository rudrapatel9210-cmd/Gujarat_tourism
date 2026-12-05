const Review = require('../models/Review');

// @desc    Submit a review
// @route   POST /api/v1/reviews
// @access  Private
exports.createReview = async (req, res, next) => {
  try {
    const { packageId, destinationId, targetName, rating, title, comment } = req.body;

    const review = await Review.create({
      user: req.user.id,
      userName: req.user.name,
      package: packageId || undefined,
      destination: destinationId || undefined,
      targetName: targetName || 'Gujarat Tourism Experience',
      rating,
      title,
      comment,
      isApproved: true // Approved by default, admin can moderate
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for sharing your experience! Your review is now published.',
      review
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get approved reviews (with optional package/destination filter)
// @route   GET /api/v1/reviews
// @access  Public
exports.getReviews = async (req, res, next) => {
  try {
    const { packageId, destinationId, limit = 10 } = req.query;
    const query = { isApproved: true };

    if (packageId) query.package = packageId;
    if (destinationId) query.destination = destinationId;

    const reviews = await Review.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit, 10));

    res.json({
      success: true,
      count: reviews.length,
      reviews
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all reviews for admin moderation
// @route   GET /api/v1/reviews/admin
// @access  Private/Admin
exports.getAdminReviews = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10)));
    const skip = (pageNum - 1) * limitNum;

    const [reviews, total] = await Promise.all([
      Review.find()
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Review.countDocuments()
    ]);

    res.json({
      success: true,
      count: reviews.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      reviews
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Toggle approve / delete review (Admin)
// @route   PUT /api/v1/reviews/:id/approve
// @access  Private/Admin
exports.toggleApproveReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    review.isApproved = !review.isApproved;
    await review.save();

    res.json({
      success: true,
      message: `Review ${review.isApproved ? 'approved' : 'hidden'} successfully`,
      review
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete review (Admin)
// @route   DELETE /api/v1/reviews/:id
// @access  Private/Admin
exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }
    res.json({ success: true, message: 'Review deleted successfully' });
  } catch (err) {
    next(err);
  }
};
