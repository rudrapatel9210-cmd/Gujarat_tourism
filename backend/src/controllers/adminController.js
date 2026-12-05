const User = require('../models/User');
const Package = require('../models/Package');
const Booking = require('../models/Booking');
const Enquiry = require('../models/Enquiry');
const Review = require('../models/Review');

// @desc    Get admin dashboard metrics & stats
// @route   GET /api/v1/admin/dashboard
// @access  Private/Admin
exports.getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalPackages,
      activePackages,
      totalCustomers,
      totalBookings,
      pendingBookings,
      confirmedBookings,
      cancelledBookings,
      completedBookings,
      totalEnquiries,
      newEnquiries,
      revenueStats,
      monthlyBookingsAgg
    ] = await Promise.all([
      Package.countDocuments(),
      Package.countDocuments({ availability: true }),
      User.countDocuments({ role: 'customer' }),
      Booking.countDocuments(),
      Booking.countDocuments({ bookingStatus: 'pending' }),
      Booking.countDocuments({ bookingStatus: 'confirmed' }),
      Booking.countDocuments({ bookingStatus: 'cancelled' }),
      Booking.countDocuments({ bookingStatus: 'completed' }),
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: 'new' }),
      // Revenue calculation:
      // We distinguish total booked value from actual collected revenue (paid bookings)
      Booking.aggregate([
        {
          $group: {
            _id: null,
            totalBookedValue: { $sum: '$totalAmount' },
            collectedRevenue: {
              $sum: {
                $cond: [{ $eq: ['$paymentStatus', 'paid'] }, '$totalAmount', 0]
              }
            }
          }
        }
      ]),
      // Recent monthly trend
      Booking.aggregate([
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' }
            },
            count: { $sum: 1 },
            value: { $sum: '$totalAmount' }
          }
        },
        { $sort: { '_id.year': -1, '_id.month': -1 } },
        { $limit: 6 }
      ])
    ]);

    const revenue = revenueStats[0] || { totalBookedValue: 0, collectedRevenue: 0 };

    res.json({
      success: true,
      stats: {
        totalPackages,
        activePackages,
        totalCustomers,
        totalBookings,
        pendingBookings,
        confirmedBookings,
        cancelledBookings,
        completedBookings,
        totalEnquiries,
        newEnquiries,
        totalBookedValue: revenue.totalBookedValue,
        collectedRevenue: revenue.collectedRevenue,
        monthlyTrends: monthlyBookingsAgg
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all bookings (Admin) with filter & search
// @route   GET /api/v1/admin/bookings
// @access  Private/Admin
exports.getAllBookings = async (req, res, next) => {
  try {
    const { search, status, paymentStatus, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status && status !== 'All') {
      query.bookingStatus = status;
    }
    if (paymentStatus && paymentStatus !== 'All') {
      query.paymentStatus = paymentStatus;
    }
    if (search) {
      query.$or = [
        { bookingReference: { $regex: search, $options: 'i' } },
        { 'contactInfo.contactName': { $regex: search, $options: 'i' } },
        { 'contactInfo.contactEmail': { $regex: search, $options: 'i' } },
        { 'packageSnapshot.name': { $regex: search, $options: 'i' } }
      ];
    }

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10)));
    const skip = (pageNum - 1) * limitNum;

    const [bookings, total] = await Promise.all([
      Booking.find(query)
        .populate('user', 'name email phone')
        .populate('package', 'name slug')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Booking.countDocuments(query)
    ]);

    res.json({
      success: true,
      count: bookings.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      bookings
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update booking status (Admin)
// @route   PUT /api/v1/admin/bookings/:id/status
// @access  Private/Admin
exports.updateBookingStatus = async (req, res, next) => {
  try {
    const { bookingStatus, paymentStatus } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (bookingStatus) booking.bookingStatus = bookingStatus;
    if (paymentStatus) booking.paymentStatus = paymentStatus;

    await booking.save();

    res.json({
      success: true,
      message: 'Booking updated successfully',
      booking
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all customers (Admin)
// @route   GET /api/v1/admin/customers
// @access  Private/Admin
exports.getAllCustomers = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    const query = { role: 'customer' };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10)));
    const skip = (pageNum - 1) * limitNum;

    const [customers, total] = await Promise.all([
      User.find(query).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      User.countDocuments(query)
    ]);

    // Attach booking count for each customer
    const customerIds = customers.map((c) => c._id);
    const bookingCounts = await Booking.aggregate([
      { $match: { user: { $in: customerIds } } },
      { $group: { _id: '$user', count: { $sum: 1 }, totalSpent: { $sum: '$totalAmount' } } }
    ]);

    const countMap = {};
    bookingCounts.forEach((b) => {
      countMap[b._id.toString()] = { count: b.count, totalSpent: b.totalSpent };
    });

    const customersWithStats = customers.map((c) => ({
      ...c.toObject(),
      bookingsCount: countMap[c._id.toString()]?.count || 0,
      totalSpent: countMap[c._id.toString()]?.totalSpent || 0
    }));

    res.json({
      success: true,
      count: customersWithStats.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      customers: customersWithStats
    });
  } catch (err) {
    next(err);
  }
};
