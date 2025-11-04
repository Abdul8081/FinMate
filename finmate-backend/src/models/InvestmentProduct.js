const mongoose = require('mongoose');

const investmentProductSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: true,
    unique: true,
    maxlength: 100
  },
  productCode: {
    type: String,
    unique: true,
    maxlength: 20
  },
  riskLevel: {
    type: String,
    required: true,
    enum: ['Low', 'Medium', 'High', 'Very High']
  },
  expectedReturnsMin: {
    type: Number,
    min: 0
  },
  expectedReturnsMax: {
    type: Number,
    min: 0
  },
  minInvestment: {
    type: Number,
    default: 0
  },
  tenureMinMonths: {
    type: Number
  },
  tenureMaxMonths: {
    type: Number
  },
  description: {
    type: String
  },
  features: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('InvestmentProduct', investmentProductSchema);
