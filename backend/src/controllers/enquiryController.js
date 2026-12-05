const Enquiry = require('../models/Enquiry');

// @desc    Submit a contact enquiry
// @route   POST /api/v1/enquiries
// @access  Public
exports.createEnquiry = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      subject,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out to Gujarat Tourism! Our official concierge team has received your enquiry and will respond within 24 hours.',
      enquiry
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all enquiries (Admin)
// @route   GET /api/v1/enquiries
// @access  Private/Admin
exports.getEnquiries = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status && status !== 'All') {
      query.status = status;
    }

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10)));
    const skip = (pageNum - 1) * limitNum;

    const [enquiries, total] = await Promise.all([
      Enquiry.find(query).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Enquiry.countDocuments(query)
    ]);

    res.json({
      success: true,
      count: enquiries.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      enquiries
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update enquiry status & admin notes (Admin)
// @route   PUT /api/v1/enquiries/:id
// @access  Private/Admin
exports.updateEnquiry = async (req, res, next) => {
  try {
    const { status, adminNotes } = req.body;
    const enquiry = await Enquiry.findById(req.params.id);

    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry not found' });
    }

    if (status) enquiry.status = status;
    if (adminNotes !== undefined) enquiry.adminNotes = adminNotes;

    await enquiry.save();

    res.json({
      success: true,
      message: 'Enquiry updated successfully',
      enquiry
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete enquiry (Admin)
// @route   DELETE /api/v1/enquiries/:id
// @access  Private/Admin
exports.deleteEnquiry = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry not found' });
    }
    res.json({ success: true, message: 'Enquiry deleted successfully' });
  } catch (err) {
    next(err);
  }
};
