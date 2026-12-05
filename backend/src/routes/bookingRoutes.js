const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getBooking,
  cancelBooking,
  processBookingPayment
} = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const {
  createBookingValidator,
  cancelBookingValidator
} = require('../validators/bookingValidator');

// All booking routes require user authentication
router.use(protect);

router.post('/', createBookingValidator, validate, createBooking);
router.get('/my', getMyBookings);
router.get('/:idOrRef', getBooking);
router.put('/:id/cancel', cancelBookingValidator, validate, cancelBooking);
router.post('/:idOrRef/pay', processBookingPayment);

module.exports = router;
