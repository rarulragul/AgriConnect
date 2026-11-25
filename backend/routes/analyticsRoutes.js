const express = require('express');
const router = express.Router();
const {
  getFarmerAnalytics,
  getAdminAnalytics,
} = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.get('/farmer', authorize('farmer', 'admin'), getFarmerAnalytics);
router.get('/admin', authorize('admin'), getAdminAnalytics);

module.exports = router;
