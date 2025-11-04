const RiskAssessment = require('../models/RiskAssessment');
const ResponseHandler = require('../utils/responseHandler');

// Calculate risk score based on parameters
const calculateRiskScore = (data) => {
  let score = 0;

  // Age factor (younger = higher risk tolerance)
  if (data.age < 30) score += 30;
  else if (data.age < 40) score += 25;
  else if (data.age < 50) score += 15;
  else score += 5;

  // Income factor
  if (data.monthlyIncome > 100000) score += 20;
  else if (data.monthlyIncome > 50000) score += 15;
  else score += 10;

  // EMI burden (lower burden = higher capacity)
  if (data.emiBurdenPercentage < 20) score += 20;
  else if (data.emiBurdenPercentage < 40) score += 15;
  else score += 5;

  // Dependents (fewer = higher capacity)
  if (data.numberOfDependents === 0) score += 15;
  else if (data.numberOfDependents <= 2) score += 10;
  else score += 5;

  // Job type
  if (data.jobType === 'stable') score += 10;
  else if (data.jobType === 'moderate') score += 7;
  else score += 3;

  // Growth preference
  if (data.growthPreference === 'high') score += 5;
  else if (data.growthPreference === 'medium') score += 3;
  else score += 1;

  return Math.min(score, 100); // Cap at 100
};

// Determine risk profile based on score
const getRiskProfile = (score) => {
  if (score >= 70) return 'Aggressive';
  if (score >= 40) return 'Moderate';
  return 'Conservative';
};

// @desc    Create risk assessment
// @route   POST /api/risk-assessments
// @access  Private
exports.createRiskAssessment = async (req, res, next) => {
  try {
    const assessmentData = {
      ...req.body,
      userId: req.user._id
    };

    // Calculate risk score
    assessmentData.riskScore = calculateRiskScore(assessmentData);
    assessmentData.riskProfile = getRiskProfile(assessmentData.riskScore);

    const assessment = await RiskAssessment.create(assessmentData);
    ResponseHandler.created(res, { assessment }, 'Risk assessment created successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Get latest risk assessment
// @route   GET /api/risk-assessments/latest
// @access  Private
exports.getLatestAssessment = async (req, res, next) => {
  try {
    const assessment = await RiskAssessment.findOne({ userId: req.user._id })
      .sort({ assessmentDate: -1 });

    if (!assessment) {
      return ResponseHandler.notFound(res, 'No risk assessment found');
    }

    ResponseHandler.success(res, { assessment });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all risk assessments
// @route   GET /api/risk-assessments
// @access  Private
exports.getAllAssessments = async (req, res, next) => {
  try {
    const assessments = await RiskAssessment.find({ userId: req.user._id })
      .sort({ assessmentDate: -1 });

    ResponseHandler.success(res, { assessments });
  } catch (error) {
    next(error);
  }
};
