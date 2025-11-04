const mongoose = require('mongoose');

const userInvestmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InvestmentProduct',
    required: true
  },
  investmentAmount: {
    type: Number,
    required: true,
    min: 0
  },
  investmentDate: {
    type: Date,
    required: true
  },
  maturityDate: {
    type: Date
  },
  currentValue: {
    type: Number,
    default: 0
  },
  returnsPercentage: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['active', 'matured', 'closed', 'pending'],
    default: 'active'
  },
  notes: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

userInvestmentSchema.index({ userId: 1, status: 1 });

module.exports = mongoose.model('UserInvestment', userInvestmentSchema);
