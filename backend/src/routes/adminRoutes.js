const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllBookings,
  updateBookingStatus,
  getAllCustomers
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');
const { validate } = require('../middleware/validate');
const { updateBookingStatusValidator } = require('../validators/bookingValidator');

// Protect all admin routes: Requires authentication and 'admin' role
router.use(protect);
router.use(authorize('admin'));

router.get('/dashboard', getDashboardStats);
router.get('/bookings', getAllBookings);
router.put('/bookings/:id/status', updateBookingStatusValidator, validate, updateBookingStatus);
router.get('/customers', getAllCustomers);

module.exports = router;
