const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  transactionDate: {
    type: Date,
    required: true,
    index: true
  },
  description: {
    type: String,
    required: true,
    maxlength: 255
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Mandatory/Utility',
      'Non-Mandatory (Food/Grocery/Households)',
      'Luxury/Discretionary',
      'Investment/Savings',
      'Travel',
      'Adjustment (Refunds/Reversals)'
    ],
    index: true
  },
  subcategory: {
    type: String,
    maxlength: 50
  },
  transactionType: {
    type: String,
    enum: ['debit', 'credit'],
    default: 'debit'
  },
  paymentMode: {
    type: String,
    enum: ['Card', 'UPI', 'Net Banking', 'Cash', 'Other']
  },
  notes: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

// Compound index for efficient queries
transactionSchema.index({ userId: 1, transactionDate: -1 });
transactionSchema.index({ userId: 1, category: 1 });

module.exports = mongoose.model('Transaction', transactionSchema);
