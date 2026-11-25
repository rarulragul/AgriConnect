const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');

// @desc    Get analytics for logged-in farmer
// @route   GET /api/analytics/farmer
// @access  Private (Farmer)
const getFarmerAnalytics = async (req, res, next) => {
  try {
    const farmerId = req.user._id;

    // Find all products by this farmer
    const products = await Product.find({ farmer: farmerId });
    const productIds = products.map((p) => p._id);
    const totalProducts = products.length;
    const lowStockProducts = products.filter((p) => p.stock > 0 && p.stock <= 20).length;
    const outOfStockProducts = products.filter((p) => p.stock === 0).length;

    // Find all orders containing this farmer's products
    const orders = await Order.find({ 'items.farmer': farmerId }).sort({ createdAt: -1 });

    let totalRevenue = 0;
    let pendingOrders = 0;
    let completedOrders = 0;
    let totalItemsSold = 0;

    // Group sales by month (last 6 months)
    const monthlySalesMap = {};
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${months[d.getMonth()]} ${d.getFullYear()}`;
      monthlySalesMap[key] = { month: key, revenue: 0, orders: 0 };
    }

    orders.forEach((order) => {
      const orderDate = new Date(order.createdAt);
      const mKey = `${months[orderDate.getMonth()]} ${orderDate.getFullYear()}`;

      let orderFarmerTotal = 0;
      let orderFarmerItems = 0;

      order.items.forEach((item) => {
        if (item.farmer.toString() === farmerId.toString()) {
          const itemTotal = item.price * item.quantity;
          orderFarmerTotal += itemTotal;
          orderFarmerItems += item.quantity;
        }
      });

      if (order.orderStatus === 'Delivered') {
        completedOrders += 1;
        totalRevenue += orderFarmerTotal;
      } else if (order.orderStatus === 'Pending' || order.orderStatus === 'Processing' || order.orderStatus === 'Confirmed') {
        pendingOrders += 1;
        // Also add paid/confirmed to revenue for realistic projection
        totalRevenue += orderFarmerTotal;
      }

      totalItemsSold += orderFarmerItems;

      if (monthlySalesMap[mKey]) {
        monthlySalesMap[mKey].revenue += orderFarmerTotal;
        monthlySalesMap[mKey].orders += 1;
      }
    });

    const monthlySales = Object.values(monthlySalesMap);

    // Category breakdown for farmer's products
    const categoryCount = {};
    products.forEach((p) => {
      categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
    });
    const categoryData = Object.keys(categoryCount).map((cat) => ({
      name: cat,
      count: categoryCount[cat],
    }));

    res.status(200).json({
      success: true,
      stats: {
        totalRevenue: Math.round(totalRevenue),
        totalOrders: orders.length,
        pendingOrders,
        completedOrders,
        totalProducts,
        totalItemsSold,
        lowStockProducts,
        outOfStockProducts,
      },
      monthlySales,
      categoryData,
      recentOrders: orders.slice(0, 5),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get platform-wide analytics for admin
// @route   GET /api/analytics/admin
// @access  Private (Admin)
const getAdminAnalytics = async (req, res, next) => {
  try {
    const totalFarmers = await User.countDocuments({ role: 'farmer' });
    const totalBuyers = await User.countDocuments({ role: 'buyer' });
    const totalProducts = await Product.countDocuments();
    const activeProducts = await Product.countDocuments({ status: 'active' });

    const orders = await Order.find().sort({ createdAt: -1 });
    const totalOrders = orders.length;

    let grossMerchandiseValue = 0;
    let pendingOrders = 0;
    let deliveredOrders = 0;

    const statusMap = {
      Pending: 0,
      Confirmed: 0,
      Processing: 0,
      Shipped: 0,
      Delivered: 0,
      Cancelled: 0,
    };

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    const monthlySalesMap = {};
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${months[d.getMonth()]} ${d.getFullYear()}`;
      monthlySalesMap[key] = { month: key, revenue: 0, orders: 0 };
    }

    orders.forEach((order) => {
      grossMerchandiseValue += order.totalPrice || 0;
      if (order.orderStatus === 'Pending') pendingOrders++;
      if (order.orderStatus === 'Delivered') deliveredOrders++;

      if (statusMap[order.orderStatus] !== undefined) {
        statusMap[order.orderStatus]++;
      }

      const orderDate = new Date(order.createdAt);
      const mKey = `${months[orderDate.getMonth()]} ${orderDate.getFullYear()}`;
      if (monthlySalesMap[mKey]) {
        monthlySalesMap[mKey].revenue += order.totalPrice || 0;
        monthlySalesMap[mKey].orders += 1;
      }
    });

    const statusDistribution = Object.keys(statusMap).map((key) => ({
      name: key,
      value: statusMap[key],
    }));

    // Products by category
    const categoryStats = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    const categoryDistribution = categoryStats.map((item) => ({
      name: item._id,
      count: item.count,
    }));

    const recentOrders = await Order.find()
      .populate('buyer', 'name email')
      .sort({ createdAt: -1 })
      .limit(6);

    const recentUsers = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(6);

    res.status(200).json({
      success: true,
      stats: {
        grossMerchandiseValue: Math.round(grossMerchandiseValue),
        totalOrders,
        pendingOrders,
        deliveredOrders,
        totalFarmers,
        totalBuyers,
        totalProducts,
        activeProducts,
      },
      monthlySales: Object.values(monthlySalesMap),
      statusDistribution,
      categoryDistribution,
      recentOrders,
      recentUsers,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFarmerAnalytics,
  getAdminAnalytics,
};
