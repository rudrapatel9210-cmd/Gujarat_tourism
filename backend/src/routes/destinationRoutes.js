const express = require('express');
const router = express.Router();
const {
  getDestinations,
  getFeaturedDestinations,
  getCategories,
  getDestination,
  createDestination,
  updateDestination,
  deleteDestination
} = require('../controllers/destinationController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.get('/', getDestinations);
router.get('/featured', getFeaturedDestinations);
router.get('/categories', getCategories);
router.get('/:idOrSlug', getDestination);

// Admin-only management
router.post('/', protect, authorize('admin'), createDestination);
router.put('/:id', protect, authorize('admin'), updateDestination);
router.delete('/:id', protect, authorize('admin'), deleteDestination);

module.exports = router;
