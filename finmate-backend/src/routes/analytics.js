const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getSpendingTrend
} = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/dashboard', getDashboardStats);
router.get('/spending-trend', getSpendingTrend);

module.exports = router;
