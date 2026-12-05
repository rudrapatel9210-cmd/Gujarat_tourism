const crypto = require('crypto');
const Booking = require('../models/Booking');
const Package = require('../models/Package');

// Generate unique booking reference: GUJ-YYYYMMDD-XXXX
const generateBookingReference = () => {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomHex = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `GUJ-${dateStr}-${randomHex}`;
};

// @desc    Create a new booking (calculated on server)
// @route   POST /api/v1/bookings
// @access  Private (Customer or Admin)
exports.createBooking = async (req, res, next) => {
  try {
    const {
      packageId,
      travelDate,
      accommodationTier = 'threeStar',
      travellers,
      contactInfo,
      specialRequests
    } = req.body;

    // 1. Load package from MongoDB
    const pkg = await Package.findById(packageId);
    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'The requested tour package was not found.'
      });
    }

    if (!pkg.availability) {
      return res.status(400).json({
        success: false,
        message: 'This tour package is currently unavailable for booking.'
      });
    }

    // 2. Validate travel date (cannot be in the past)
    if (!travelDate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid departure travel date.'
      });
    }

    const travelDateObj = new Date(travelDate);
    if (isNaN(travelDateObj.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid departure travel date format.'
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (travelDateObj < today) {
      return res.status(400).json({
        success: false,
        message: 'Travel departure date cannot be in the past.'
      });
    }

    if (!travellers || !Array.isArray(travellers) || travellers.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one traveller is required for booking.'
      });
    }

    // 3. Resolve trusted pricing from package record on server
    let unitPrice = pkg.price;
    let hotelType = 'Standard Hotel';
    if (accommodationTier === 'budget') {
      unitPrice = pkg.accommodationTiers?.budget?.price ?? pkg.price;
      hotelType = pkg.accommodationTiers?.budget?.hotelType ?? 'Comfort Standard 2-Star';
    } else if (accommodationTier === 'threeStar') {
      unitPrice = pkg.accommodationTiers?.threeStar?.price ?? (pkg.price * 1.25);
      hotelType = pkg.accommodationTiers?.threeStar?.hotelType ?? '3-Star Premium Deluxe';
    } else if (accommodationTier === 'fourStar') {
      unitPrice = pkg.accommodationTiers?.fourStar?.price ?? (pkg.price * 1.6);
      hotelType = pkg.accommodationTiers?.fourStar?.hotelType ?? '4-Star Luxury Heritage Resort';
    }

    const travellerCount = travellers.length;
    const subtotal = unitPrice * travellerCount;
    const taxAmount = Math.round(subtotal * 0.05); // 5% GST
    const totalAmount = subtotal + taxAmount;

    // 4. Create snapshot & booking
    const bookingReference = generateBookingReference();

    const booking = await Booking.create({
      bookingReference,
      user: req.user.id,
      package: pkg._id,
      packageSnapshot: {
        name: pkg.name,
        slug: pkg.slug,
        durationText: pkg.durationText,
        category: pkg.category,
        image: pkg.images && pkg.images.length > 0 ? pkg.images[0] : '',
        accommodationTier,
        hotelType,
        unitPrice
      },
      travelDate: travelDateObj,
      travellers,
      travellerCount,
      contactInfo: {
        contactName: (contactInfo && contactInfo.contactName) || req.user.name || 'Gujarat Traveller',
        contactEmail: (contactInfo && contactInfo.contactEmail) || req.user.email,
        contactPhone: (contactInfo && contactInfo.contactPhone) || req.user.phone || '9876543210'
      },
      specialRequests: specialRequests || '',
      subtotal,
      taxAmount,
      totalAmount,
      bookingStatus: 'confirmed',
      paymentStatus: 'unpaid'
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully!',
      booking
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get user's personal booking history
// @route   GET /api/v1/bookings/my
// @access  Private
exports.getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('package', 'name images durationText slug')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single booking by ID or reference (with ownership check)
// @route   GET /api/v1/bookings/:idOrRef
// @access  Private
exports.getBooking = async (req, res, next) => {
  try {
    const { idOrRef } = req.params;
    let booking;

    if (idOrRef.match(/^[0-9a-fA-F]{24}$/)) {
      booking = await Booking.findById(idOrRef).populate('package').populate('user', 'name email phone');
    } else {
      booking = await Booking.findOne({ bookingReference: idOrRef })
        .populate('package')
        .populate('user', 'name email phone');
    }

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found.'
      });
    }

    // Ownership check: Customer can only access their own booking
    if (req.user.role !== 'admin' && booking.user._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You do not have permission to view this booking.'
      });
    }

    res.json({
      success: true,
      booking
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Cancel booking (with 20% deduction policy)
// @route   PUT /api/v1/bookings/:id/cancel
// @access  Private
exports.cancelBooking = async (req, res, next) => {
  try {
    const { reason } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found.'
      });
    }

    // Ownership check
    if (req.user.role !== 'admin' && booking.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You cannot cancel another user\'s booking.'
      });
    }

    if (booking.bookingStatus === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'This booking is already cancelled.'
      });
    }

    // Calculate 20% cancellation deduction
    const deductionPercentage = 20;
    const deductionAmount = Math.round((booking.totalAmount * deductionPercentage) / 100);
    const eligibleRefundAmount = booking.totalAmount - deductionAmount;

    booking.bookingStatus = 'cancelled';
    booking.cancellation = {
      isCancelled: true,
      cancelledAt: new Date(),
      reason: reason || 'Cancelled by traveller',
      deductionPercentage,
      deductionAmount,
      eligibleRefundAmount,
      refundStatus: booking.paymentStatus === 'paid' ? 'pending_approval' : 'not_applicable'
    };

    await booking.save();

    res.json({
      success: true,
      message: `Booking cancelled successfully. In accordance with Gujarat Tourism policy, a 20% cancellation fee (₹${deductionAmount.toLocaleString('en-IN')}) applies. Eligible refund calculation: ₹${eligibleRefundAmount.toLocaleString('en-IN')}.`,
      booking
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Process booking payment (Card, UPI, NetBanking, Simulated Gateway)
// @route   POST /api/v1/bookings/:idOrRef/pay
// @access  Private
exports.processBookingPayment = async (req, res, next) => {
  try {
    const { idOrRef } = req.params;
    const { paymentMethod = 'card', upiId, cardLast4 = '4242', bankName } = req.body;

    let booking;
    if (idOrRef.match(/^[0-9a-fA-F]{24}$/)) {
      booking = await Booking.findById(idOrRef);
    } else {
      booking = await Booking.findOne({ bookingReference: idOrRef });
    }

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking reservation not found.'
      });
    }

    // Ownership check
    if (req.user.role !== 'admin' && booking.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You do not have permission to pay for this booking.'
      });
    }

    if (booking.bookingStatus === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Cannot process payment for a cancelled booking reservation.'
      });
    }

    if (booking.paymentStatus === 'paid') {
      return res.status(400).json({
        success: false,
        message: 'This booking is already paid in full.'
      });
    }

    const randomSuffix = crypto.randomBytes(4).toString('hex').toUpperCase();
    const paymentId = `PAY_GUJ_${Date.now()}_${randomSuffix}`;
    const orderId = `ORD_GUJ_${Date.now()}`;
    const signature = `SIG_SHA256_${crypto.randomBytes(8).toString('hex')}`;

    let providerText = 'Gujarat Tourism Official Payment Gateway';
    if (paymentMethod === 'upi') {
      providerText = `BHIM / UPI (${upiId || 'Direct QR Pay'})`;
    } else if (paymentMethod === 'card') {
      providerText = `Credit/Debit Card (ending in ${cardLast4 || '4242'})`;
    } else if (paymentMethod === 'netbanking') {
      providerText = `Net Banking (${bankName || 'State Bank of India'})`;
    }

    booking.paymentStatus = 'paid';
    booking.paymentDetails = {
      provider: providerText,
      orderId,
      paymentId,
      signature,
      paidAt: new Date()
    };

    await booking.save();

    res.json({
      success: true,
      message: `Payment of ₹${booking.totalAmount.toLocaleString('en-IN')} successfully verified!`,
      booking
    });
  } catch (err) {
    next(err);
  }
};
