const mongoose = require('mongoose');

const riskAssessmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  age: {
    type: Number,
    required: true,
    min: 18,
    max: 100
  },
  monthlyIncome: {
    type: Number,
    required: true,
    min: 0
  },
  emiBurdenPercentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  numberOfDependents: {
    type: Number,
    default: 0,
    min: 0
  },
  jobType: {
    type: String,
    required: true,
    enum: ['stable', 'moderate', 'variable']
  },
  growthPreference: {
    type: String,
    required: true,
    enum: ['low', 'medium', 'high']
  },
  riskScore: {
    type: Number,
    min: 0,
    max: 100
  },
  riskProfile: {
    type: String,
    required: true,
    enum: ['Conservative', 'Moderate', 'Aggressive']
  },
  assessmentDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: { createdAt: 'assessmentDate', updatedAt: false }
});

riskAssessmentSchema.index({ userId: 1, assessmentDate: -1 });

module.exports = mongoose.model('RiskAssessment', riskAssessmentSchema);
