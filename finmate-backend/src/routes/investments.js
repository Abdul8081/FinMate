const express = require('express');
const router = express.Router();
const {
  getInvestmentProducts,
  getUserInvestments,
  createInvestment,
  getPortfolioSummary
} = require('../controllers/investmentController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/products', getInvestmentProducts);
router.get('/my-investments', getUserInvestments);
router.post('/', createInvestment);
router.get('/portfolio/summary', getPortfolioSummary);

module.exports = router;
