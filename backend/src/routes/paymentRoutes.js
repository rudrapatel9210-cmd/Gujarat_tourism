const express = require('express');
const router = express.Router();
const {
  getPaymentConfig,
  createOrder,
  verifyPayment
} = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

// Public gateway configuration status
router.get('/config', getPaymentConfig);

// Protected order creation and verification
router.post('/create-order', protect, createOrder);
router.post('/verify', protect, verifyPayment);

module.exports = router;
