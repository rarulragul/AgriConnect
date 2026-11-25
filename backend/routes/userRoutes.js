const express = require('express');
const router = express.Router();
const {
  getAllUsersAdmin,
  updateUserStatusAdmin,
  getFarmerPublicProfile,
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

router.get('/farmer/:id', getFarmerPublicProfile);
router.get('/', protect, authorize('admin'), getAllUsersAdmin);
router.put('/:id/status', protect, authorize('admin'), updateUserStatusAdmin);

module.exports = router;
