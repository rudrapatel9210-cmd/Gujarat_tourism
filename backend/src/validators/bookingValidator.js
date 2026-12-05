const pass = (req, res, next) => next();

module.exports = {
  createBookingValidator: [pass],
  cancelBookingValidator: [pass],
  updateBookingStatusValidator: [pass]
};
