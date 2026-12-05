const express = require('express');
const router = express.Router();
const {
  getPackages,
  getFeaturedPackages,
  getPackage,
  createPackage,
  updatePackage,
  deletePackage
} = require('../controllers/packageController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');
const { validate } = require('../middleware/validate');
const { packageValidator } = require('../validators/packageValidator');

router.get('/', getPackages);
router.get('/featured', getFeaturedPackages);
router.get('/:idOrSlug', getPackage);

// Admin-only management
router.post('/', protect, authorize('admin'), packageValidator, validate, createPackage);
router.put('/:id', protect, authorize('admin'), updatePackage);
router.delete('/:id', protect, authorize('admin'), deletePackage);

module.exports = router;
