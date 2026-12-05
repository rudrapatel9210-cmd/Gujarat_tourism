const express = require('express');
const router = express.Router();
const {
  createEnquiry,
  getEnquiries,
  updateEnquiry,
  deleteEnquiry
} = require('../controllers/enquiryController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');
const { validate } = require('../middleware/validate');
const { enquiryValidator } = require('../validators/enquiryValidator');

// Public contact submission
router.post('/', enquiryValidator, validate, createEnquiry);

// Admin enquiry management
router.get('/', protect, authorize('admin'), getEnquiries);
router.put('/:id', protect, authorize('admin'), updateEnquiry);
router.delete('/:id', protect, authorize('admin'), deleteEnquiry);

module.exports = router;
