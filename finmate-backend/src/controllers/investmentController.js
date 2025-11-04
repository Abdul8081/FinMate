const InvestmentProduct = require('../models/InvestmentProduct');
const UserInvestment = require('../models/UserInvestment');
const ResponseHandler = require('../utils/responseHandler');

// @desc    Get all investment products
// @route   GET /api/investments/products
// @access  Private
exports.getInvestmentProducts = async (req, res, next) => {
  try {
    const { riskLevel } = req.query;
    const query = { isActive: true };

    if (riskLevel) {
      query.riskLevel = riskLevel;
    }

    const products = await InvestmentProduct.find(query)
      .sort({ riskLevel: 1, expectedReturnsMax: -1 });

    ResponseHandler.success(res, { products });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user investments
// @route   GET /api/investments/my-investments
// @access  Private
exports.getUserInvestments = async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = { userId: req.user._id };

    if (status) {
      query.status = status;
    }

    const investments = await UserInvestment.find(query)
      .populate('productId', 'productName productCode riskLevel')
      .sort({ investmentDate: -1 });

    ResponseHandler.success(res, { investments });
  } catch (error) {
    next(error);
  }
};

// @desc    Create user investment
// @route   POST /api/investments
// @access  Private
exports.createInvestment = async (req, res, next) => {
  try {
    const investmentData = {
      ...req.body,
      userId: req.user._id,
      currentValue: req.body.investmentAmount // Initial value
    };

    const investment = await UserInvestment.create(investmentData);
    const populatedInvestment = await investment.populate('productId', 'productName productCode riskLevel');

    ResponseHandler.created(res, { investment: populatedInvestment }, 'Investment created successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Get portfolio summary
// @route   GET /api/investments/portfolio/summary
// @access  Private
exports.getPortfolioSummary = async (req, res, next) => {
  try {
    const summary = await UserInvestment.aggregate([
      {
        $match: {
          userId: req.user._id,
          status: 'active'
        }
      },
      {
        $group: {
          _id: null,
          totalInvestments: { $sum: 1 },
          totalInvested: { $sum: '$investmentAmount' },
          totalCurrentValue: { $sum: '$currentValue' },
          averageReturns: { $avg: '$returnsPercentage' }
        }
      }
    ]);

    const portfolioSummary = summary[0] || {
      totalInvestments: 0,
      totalInvested: 0,
      totalCurrentValue: 0,
      averageReturns: 0
    };

    ResponseHandler.success(res, { portfolio: portfolioSummary });
  } catch (error) {
    next(error);
  }
};
