const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getOrderById,
  getFarmerOrders,
  updateOrderStatus,
  getAllOrdersAdmin,
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.post('/', createOrder);
router.get('/my-orders', getMyOrders);
router.get('/farmer/orders', authorize('farmer', 'admin'), getFarmerOrders);
router.get('/admin/all', authorize('admin'), getAllOrdersAdmin);
router.get('/:id', getOrderById);
router.put('/:id/status', authorize('farmer', 'admin'), updateOrderStatus);

module.exports = router;
