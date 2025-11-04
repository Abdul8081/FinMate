const mongoose = require('mongoose');

const spendingAnalysisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  month: {
    type: Number,
    required: true,
    min: 1,
    max: 12
  },
  year: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  totalAmount: {
    type: Number,
    required: true,
    default: 0
  },
  transactionCount: {
    type: Number,
    default: 0
  },
  averageTransaction: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Unique constraint
spendingAnalysisSchema.index({ userId: 1, month: 1, year: 1, category: 1 }, { unique: true });

module.exports = mongoose.model('SpendingAnalysis', spendingAnalysisSchema);
