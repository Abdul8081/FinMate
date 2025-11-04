const mongoose = require('mongoose');

const advisoryRecommendationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  assessmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RiskAssessment'
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InvestmentProduct',
    required: true
  },
  recommendedAmount: {
    type: Number,
    required: true,
    min: 0
  },
  allocationPercentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  expectedReturns: {
    type: Number
  },
  reasoning: {
    type: String
  },
  recommendationDate: {
    type: Date,
    default: Date.now
  },
  isAccepted: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model('AdvisoryRecommendation', advisoryRecommendationSchema);
