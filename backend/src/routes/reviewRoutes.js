const express = require('express');
const router = express.Router();
const {
  createReview,
  getReviews,
  getAdminReviews,
  toggleApproveReview,
  deleteReview
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');
const { validate } = require('../middleware/validate');
const { reviewValidator } = require('../validators/reviewValidator');

// Public read approved reviews
router.get('/', getReviews);

// Authenticated user submit review
router.post('/', protect, reviewValidator, validate, createReview);

// Admin review moderation
router.get('/admin', protect, authorize('admin'), getAdminReviews);
router.put('/:id/approve', protect, authorize('admin'), toggleApproveReview);
router.delete('/:id', protect, authorize('admin'), deleteReview);

module.exports = router;
