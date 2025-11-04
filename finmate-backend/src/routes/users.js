const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const User = require('../models/User');
const ResponseHandler = require('../utils/responseHandler');

router.use(protect);

// @desc    Update user profile
// @route   PUT /api/users/profile
router.put('/profile', async (req, res, next) => {
  try {
    const { name, monthlyIncome, phone } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, monthlyIncome, phone, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    ResponseHandler.success(res, { user }, 'Profile updated successfully');
  } catch (error) {
    next(error);
  }
});

module.exports = router;
