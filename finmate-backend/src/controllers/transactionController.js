const Transaction = require('../models/Transaction');
const ResponseHandler = require('../utils/responseHandler');

// @desc    Create transaction
// @route   POST /api/transactions
// @access  Private
exports.createTransaction = async (req, res, next) => {
  try {
    const transactionData = {
      ...req.body,
      userId: req.user._id
    };

    const transaction = await Transaction.create(transactionData);
    ResponseHandler.created(res, { transaction }, 'Transaction created successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Get user transactions
// @route   GET /api/transactions
// @access  Private
exports.getUserTransactions = async (req, res, next) => {
  try {
    const { page = 1, limit = 50, category, startDate, endDate } = req.query;

    const query = { userId: req.user._id };

    if (category) {
      query.category = category;
    }

    if (startDate || endDate) {
      query.transactionDate = {};
      if (startDate) query.transactionDate.$gte = new Date(startDate);
      if (endDate) query.transactionDate.$lte = new Date(endDate);
    }

    const transactions = await Transaction.find(query)
      .sort({ transactionDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Transaction.countDocuments(query);

    ResponseHandler.success(res, {
      transactions,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get transaction by ID
// @route   GET /api/transactions/:id
// @access  Private
exports.getTransactionById = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!transaction) {
      return ResponseHandler.notFound(res, 'Transaction not found');
    }

    ResponseHandler.success(res, { transaction });
  } catch (error) {
    next(error);
  }
};

// @desc    Update transaction
// @route   PUT /api/transactions/:id
// @access  Private
exports.updateTransaction = async (req, res, next) => {
  try {
    let transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!transaction) {
      return ResponseHandler.notFound(res, 'Transaction not found');
    }

    transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    ResponseHandler.success(res, { transaction }, 'Transaction updated successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Delete transaction
// @route   DELETE /api/transactions/:id
// @access  Private
exports.deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!transaction) {
      return ResponseHandler.notFound(res, 'Transaction not found');
    }

    ResponseHandler.success(res, null, 'Transaction deleted successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Get spending by category
// @route   GET /api/transactions/spending/by-category
// @access  Private
exports.getSpendingByCategory = async (req, res, next) => {
  try {
    const { month, year } = req.query;

    const matchStage = {
      userId: req.user._id,
      transactionType: 'debit'
    };

    if (month && year) {
      matchStage.$expr = {
        $and: [
          { $eq: [{ $month: '$transactionDate' }, parseInt(month)] },
          { $eq: [{ $year: '$transactionDate' }, parseInt(year)] }
        ]
      };
    }

    const spending = await Transaction.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$category',
          totalAmount: { $sum: '$amount' },
          transactionCount: { $sum: 1 },
          averageAmount: { $avg: '$amount' }
        }
      },
      { $sort: { totalAmount: -1 } }
    ]);

    ResponseHandler.success(res, { spending });
  } catch (error) {
    next(error);
  }
};
