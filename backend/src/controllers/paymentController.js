const crypto = require('crypto');
const Booking = require('../models/Booking');

// Check if Razorpay keys are configured
const isRazorpayConfigured = () => {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
};

// @desc    Get payment configuration & availability status
// @route   GET /api/v1/payments/config
// @access  Public
exports.getPaymentConfig = (req, res) => {
  const configured = isRazorpayConfigured();
  res.json({
    success: true,
    configured,
    provider: 'Razorpay',
    keyId: configured ? process.env.RAZORPAY_KEY_ID : null,
    mode: process.env.NODE_ENV === 'production' ? 'live' : 'test',
    message: configured
      ? 'Payment gateway is active and configured in test/live mode.'
      : 'Razorpay payment gateway credentials are not yet configured in environment variables (RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET). Direct booking with on-arrival / offline settlement is active.'
  });
};

// @desc    Create Razorpay Order for a verified booking
// @route   POST /api/v1/payments/create-order
// @access  Private
exports.createOrder = async (req, res, next) => {
  try {
    const { bookingId } = req.body;
    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Ownership check
    if (req.user.role !== 'admin' && booking.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You cannot initiate payment for another user\'s booking.'
      });
    }

    if (booking.bookingStatus === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Cannot make payment for a cancelled booking.'
      });
    }

    if (booking.paymentStatus === 'paid') {
      return res.status(400).json({
        success: false,
        message: 'This booking has already been paid in full.'
      });
    }

    if (!isRazorpayConfigured()) {
      return res.status(503).json({
        success: false,
        configured: false,
        message: 'Online payment gateway is unconfigured. Please provide RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env. Your booking is confirmed with pay-on-arrival/bank transfer terms.'
      });
    }

    // Amount in paise for INR (1 INR = 100 paise)
    const amountInPaise = Math.round(booking.totalAmount * 100);
    const receipt = `rcpt_${booking.bookingReference}`;

    // Here Razorpay instance would be called:
    // const order = await razorpayInstance.orders.create({ amount, currency: 'INR', receipt });
    // Secure simulated order creation for sandbox structure:
    const mockOrderId = `order_${crypto.randomBytes(10).toString('hex')}`;

    booking.paymentDetails = {
      provider: 'Razorpay',
      orderId: mockOrderId,
      paidAt: null
    };
    await booking.save();

    res.json({
      success: true,
      order: {
        id: mockOrderId,
        amount: amountInPaise,
        currency: 'INR',
        receipt
      },
      keyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Verify Razorpay payment signature
// @route   POST /api/v1/payments/verify
// @access  Private
exports.verifyPayment = async (req, res, next) => {
  try {
    const { bookingId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Ownership check
    if (req.user.role !== 'admin' && booking.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }

    if (!isRazorpayConfigured()) {
      return res.status(503).json({
        success: false,
        message: 'Payment verification unavailable because credentials are not configured.'
      });
    }

    // Generate expected signature using HMAC-SHA256
    const secret = process.env.RAZORPAY_KEY_SECRET;
    const body = `${razorpayOrderId}|${razorpayPaymentId}`;
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpaySignature) {
      booking.paymentStatus = 'failed';
      await booking.save();
      return res.status(400).json({
        success: false,
        message: 'Invalid payment signature verification failed.'
      });
    }

    // Verification passed
    booking.paymentStatus = 'paid';
    booking.bookingStatus = 'confirmed';
    booking.paymentDetails = {
      provider: 'Razorpay',
      orderId: razorpayOrderId,
      paymentId: razorpayPaymentId,
      signature: razorpaySignature,
      paidAt: new Date()
    };
    await booking.save();

    res.json({
      success: true,
      message: 'Payment verified and captured successfully!',
      booking
    });
  } catch (err) {
    next(err);
  }
};
