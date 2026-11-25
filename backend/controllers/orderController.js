const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private (Buyer)
const createOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress, paymentMethod, notes } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in order' });
    }

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.street || !shippingAddress.city) {
      return res.status(400).json({ success: false, message: 'Incomplete shipping address' });
    }

    // Server-side calculation & stock verification
    let itemsPrice = 0;
    const validatedOrderItems = [];

    // Verify each product and its actual current DB price & stock
    for (const item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product with ID ${item.product} could not be found.`,
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for '${product.title}'. Requested: ${item.quantity}, Available: ${product.stock}.`,
        });
      }

      const itemTotal = product.price * item.quantity;
      itemsPrice += itemTotal;

      validatedOrderItems.push({
        product: product._id,
        farmer: product.farmer,
        title: product.title,
        quantity: item.quantity,
        unit: product.unit,
        price: product.price, // Server verified price!
        image: product.images && product.images.length > 0 ? product.images[0] : '',
        status: 'Pending',
      });
    }

    // Calculate delivery and tax on server
    // Free shipping above Rs. 1000, else flat Rs. 50
    const shippingPrice = itemsPrice >= 1000 ? 0 : 50;
    // 5% standard GST / service fee
    const taxPrice = Math.round(itemsPrice * 0.05 * 100) / 100;
    const totalPrice = Math.round((itemsPrice + shippingPrice + taxPrice) * 100) / 100;

    // Check payment method & set simulated details if applicable
    const isPaid = paymentMethod === 'Simulated_Online' || paymentMethod === 'UPI_Test';
    const paymentResult = isPaid
      ? {
          id: `SIM_PAY_${Date.now()}`,
          status: 'COMPLETED (TEST SIMULATION)',
          updateTime: new Date().toISOString(),
          paymentGateway: 'AgriPay Test Sandbox (Simulation)',
        }
      : {
          status: 'PENDING_ON_DELIVERY',
          paymentGateway: 'Cash On Delivery',
        };

    // Safely decrement stock for all ordered products
    for (const item of validatedOrderItems) {
      const updatedProduct = await Product.findByIdAndUpdate(
        item.product,
        {
          $inc: { stock: -item.quantity },
        },
        { new: true }
      );

      // If stock reached 0, mark product out of stock
      if (updatedProduct && updatedProduct.stock <= 0) {
        updatedProduct.status = 'out_of_stock';
        await updatedProduct.save();
      }
    }

    // Create Order with initial timeline
    const order = await Order.create({
      buyer: req.user._id,
      items: validatedOrderItems,
      shippingAddress,
      paymentMethod,
      paymentResult,
      isPaid,
      paidAt: isPaid ? new Date() : null,
      itemsPrice,
      shippingPrice,
      taxPrice,
      totalPrice,
      orderStatus: isPaid ? 'Confirmed' : 'Pending',
      timeline: [
        {
          status: 'Order Placed',
          note: `Order registered via ${paymentMethod === 'COD' ? 'Cash on Delivery' : 'Simulated Sandbox Payment'}.`,
          date: new Date(),
        },
      ],
      notes: notes || '',
    });

    // Clear user's cart
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      order,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/my-orders
// @access  Private (Buyer)
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ buyer: req.user._id })
      .populate('items.farmer', 'name farmDetails phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private (Buyer, Farmer involved, Admin)
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('buyer', 'name email phone address')
      .populate('items.farmer', 'name farmDetails phone email address');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Access control: must be buyer, an involved farmer, or admin
    const isBuyer = order.buyer._id.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';
    const isFarmerInvolved = order.items.some(
      (item) => item.farmer && item.farmer._id.toString() === req.user._id.toString()
    );

    if (!isBuyer && !isAdmin && !isFarmerInvolved) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to view this order',
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get orders received by logged-in farmer
// @route   GET /api/orders/farmer/orders
// @access  Private (Farmer)
const getFarmerOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ 'items.farmer': req.user._id })
      .populate('buyer', 'name phone email address')
      .sort({ createdAt: -1 });

    // Filter to isolate items relevant to this farmer for easy dashboard processing
    const farmerOrders = orders.map((order) => {
      const myItems = order.items.filter(
        (i) => i.farmer && i.farmer.toString() === req.user._id.toString()
      );
      const myTotal = myItems.reduce((acc, cur) => acc + cur.price * cur.quantity, 0);

      return {
        _id: order._id,
        createdAt: order.createdAt,
        buyer: order.buyer,
        shippingAddress: order.shippingAddress,
        paymentMethod: order.paymentMethod,
        isPaid: order.isPaid,
        orderStatus: order.orderStatus,
        myItems,
        myTotal,
      };
    });

    res.status(200).json({
      success: true,
      count: farmerOrders.length,
      orders: farmerOrders,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private (Farmer, Admin)
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status, note, itemId } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const validStatuses = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    // If farmer, check if farmer owns items in this order
    if (req.user.role === 'farmer') {
      const farmerItemIndex = order.items.findIndex(
        (i) => i.farmer.toString() === req.user._id.toString() && (!itemId || i._id.toString() === itemId)
      );

      if (farmerItemIndex === -1) {
        return res.status(403).json({
          success: false,
          message: 'You have no items in this order to update',
        });
      }

      order.items[farmerItemIndex].status = status;
    }

    // If all items or if admin sets status, update general orderStatus
    if (req.user.role === 'admin' || !itemId) {
      order.orderStatus = status;
      order.items.forEach((item) => {
        if (req.user.role === 'admin' || item.farmer.toString() === req.user._id.toString()) {
          item.status = status;
        }
      });
    }

    if (status === 'Delivered') {
      order.deliveredAt = new Date();
      if (order.paymentMethod === 'COD') {
        order.isPaid = true;
        order.paidAt = new Date();
      }
    }

    order.timeline.push({
      status,
      note: note || `Order updated to ${status} by ${req.user.name} (${req.user.role})`,
      date: new Date(),
    });

    await order.save();

    res.status(200).json({
      success: true,
      message: `Order status updated to ${status}`,
      order,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all platform orders
// @route   GET /api/orders/admin/all
// @access  Private (Admin)
const getAllOrdersAdmin = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status && status !== 'All') {
      query.orderStatus = status;
    }

    const pageNumber = Math.max(1, parseInt(page, 10));
    const pageSize = Math.max(1, parseInt(limit, 10));
    const skip = (pageNumber - 1) * pageSize;

    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .populate('buyer', 'name email phone')
      .populate('items.farmer', 'name farmDetails')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageSize);

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      page: pageNumber,
      pages: Math.ceil(total / pageSize),
      orders,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getFarmerOrders,
  updateOrderStatus,
  getAllOrdersAdmin,
};
