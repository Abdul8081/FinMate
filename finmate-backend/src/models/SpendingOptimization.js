const mongoose = require('mongoose');

const spendingOptimizationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  category: {
    type: String,
    required: true
  },
  currentSpending: {
    type: Number,
    required: true
  },
  suggestedTrimPercentage: {
    type: Number,
    min: 0,
    max: 100
  },
  potentialSavings: {
    type: Number,
    default: 0
  },
  optimizationDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('SpendingOptimization', spendingOptimizationSchema);
