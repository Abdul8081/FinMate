const Transaction = require('../models/Transaction');
const UserInvestment = require('../models/UserInvestment');
const User = require('../models/User');
const ResponseHandler = require('../utils/responseHandler');

// @desc    Get dashboard statistics
// @route   GET /api/analytics/dashboard
// @access  Private
exports.getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Get current month spending
    const currentDate = new Date();
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);

    const spending = await Transaction.aggregate([
      {
        $match: {
          userId: userId,
          transactionType: 'debit',
          transactionDate: { $gte: firstDayOfMonth }
        }
      },
      {
        $group: {
          _id: null,
          totalSpending: { $sum: '$amount' }
        }
      }
    ]);

    const totalSpending = spending[0]?.totalSpending || 0;

    // Get total investments
    const investments = await UserInvestment.aggregate([
      {
        $match: {
          userId: userId,
          status: 'active'
        }
      },
      {
        $group: {
          _id: null,
          totalInvestmentValue: { $sum: '$currentValue' }
        }
      }
    ]);

    const totalInvestments = investments[0]?.totalInvestmentValue || 0;

    // Get user's monthly income
    const user = await User.findById(userId);
    const monthlyIncome = user.monthlyIncome || 0;

    // Calculate remaining balance
    const remainingBalance = monthlyIncome - totalSpending;

    ResponseHandler.success(res, {
      totalSpending,
      totalInvestments,
      monthlyIncome,
      remainingBalance
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get monthly spending trend
// @route   GET /api/analytics/spending-trend
// @access  Private
exports.getSpendingTrend = async (req, res, next) => {
  try {
    const { months = 6 } = req.query;

    const trend = await Transaction.aggregate([
      {
        $match: {
          userId: req.user._id,
          transactionType: 'debit'
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$transactionDate' },
            month: { $month: '$transactionDate' }
          },
          totalSpending: { $sum: '$amount' },
          transactionCount: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: parseInt(months) }
    ]);

    ResponseHandler.success(res, { trend });
  } catch (error) {
    next(error);
  }
};
