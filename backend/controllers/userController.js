const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// @desc    Get all users (Admin only)
// @route   GET /api/users
// @access  Private (Admin)
const getAllUsersAdmin = async (req, res, next) => {
  try {
    const { role, keyword, page = 1, limit = 20 } = req.query;
    const query = {};

    if (role && role !== 'All') {
      query.role = role;
    }

    if (keyword && keyword.trim() !== '') {
      query.$or = [
        { name: { $regex: keyword.trim(), $options: 'i' } },
        { email: { $regex: keyword.trim(), $options: 'i' } },
      ];
    }

    const pageNumber = Math.max(1, parseInt(page, 10));
    const pageSize = Math.max(1, parseInt(limit, 10));
    const skip = (pageNumber - 1) * pageSize;

    const total = await User.countDocuments(query);
    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageSize);

    res.status(200).json({
      success: true,
      count: users.length,
      total,
      page: pageNumber,
      pages: Math.ceil(total / pageSize),
      users,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user status / role (Admin only)
// @route   PUT /api/users/:id/status
// @access  Private (Admin)
const updateUserStatusAdmin = async (req, res, next) => {
  try {
    const { isActive, role } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Protect master admin from being deactivated
    if (user.role === 'admin' && user._id.toString() === req.user._id.toString() && isActive === false) {
      return res.status(400).json({
        success: false,
        message: 'Cannot deactivate your own administrator account',
      });
    }

    if (isActive !== undefined) user.isActive = isActive;
    if (role && ['farmer', 'buyer', 'admin'].includes(role)) user.role = role;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'User status updated successfully',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get public profile of a farmer
// @route   GET /api/users/farmer/:id
// @access  Public
const getFarmerPublicProfile = async (req, res, next) => {
  try {
    const farmer = await User.findOne({ _id: req.params.id, role: 'farmer' }).select(
      'name avatar farmDetails phone address createdAt'
    );

    if (!farmer) {
      return res.status(404).json({ success: false, message: 'Farmer profile not found' });
    }

    // Active products listed by this farmer
    const products = await Product.find({ farmer: farmer._id, status: 'active' });

    // Calculate farmer stats
    const totalListings = products.length;
    const totalReviews = products.reduce((acc, curr) => acc + (curr.ratingsQuantity || 0), 0);
    const avgRating =
      products.length > 0
        ? Math.round(
            (products.reduce((acc, curr) => acc + (curr.ratingsAverage || 0), 0) /
              products.length) *
              10
          ) / 10
        : 5.0;

    res.status(200).json({
      success: true,
      farmer,
      stats: {
        totalListings,
        totalReviews,
        avgRating,
      },
      products,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsersAdmin,
  updateUserStatusAdmin,
  getFarmerPublicProfile,
};
