const AdvisoryRecommendation = require('../models/AdvisoryRecommendation');
const RiskAssessment = require('../models/RiskAssessment');
const InvestmentProduct = require('../models/InvestmentProduct');
const ResponseHandler = require('../utils/responseHandler');

// @desc    Get recommendations for user
// @route   GET /api/recommendations
// @access  Private
exports.getRecommendations = async (req, res, next) => {
  try {
    const recommendations = await AdvisoryRecommendation.find({ userId: req.user._id })
      .populate('productId', 'productName productCode riskLevel expectedReturnsMin expectedReturnsMax')
      .populate('assessmentId', 'riskProfile riskScore')
      .sort({ recommendationDate: -1, allocationPercentage: -1 });

    ResponseHandler.success(res, { recommendations });
  } catch (error) {
    next(error);
  }
};

// @desc    Generate recommendations based on risk assessment
// @route   POST /api/recommendations/generate
// @access  Private
exports.generateRecommendations = async (req, res, next) => {
  try {
    // Get latest risk assessment
    const assessment = await RiskAssessment.findOne({ userId: req.user._id })
      .sort({ assessmentDate: -1 });

    if (!assessment) {
      return ResponseHandler.badRequest(res, 'Please complete risk assessment first');
    }

    // Get suitable products based on risk profile
    let riskLevels = [];
    if (assessment.riskProfile === 'Conservative') {
      riskLevels = ['Low'];
    } else if (assessment.riskProfile === 'Moderate') {
      riskLevels = ['Low', 'Medium'];
    } else {
      riskLevels = ['Medium', 'High', 'Very High'];
    }

    const products = await InvestmentProduct.find({
      riskLevel: { $in: riskLevels },
      isActive: true
    }).limit(5);

    // Calculate allocations based on risk profile
    const allocations = {
      'Conservative': [40, 30, 20, 10],
      'Moderate': [30, 30, 25, 15],
      'Aggressive': [25, 25, 25, 25]
    };

    const allocationPercentages = allocations[assessment.riskProfile] || allocations['Moderate'];

    // Create recommendations
    const recommendations = [];
    for (let i = 0; i < products.length && i < allocationPercentages.length; i++) {
      const recommendedAmount = (req.user.monthlyIncome * allocationPercentages[i]) / 100;

      const recommendation = await AdvisoryRecommendation.create({
        userId: req.user._id,
        assessmentId: assessment._id,
        productId: products[i]._id,
        recommendedAmount,
        allocationPercentage: allocationPercentages[i],
        expectedReturns: (products[i].expectedReturnsMin + products[i].expectedReturnsMax) / 2,
        reasoning: `Based on your ${assessment.riskProfile.toLowerCase()} risk profile`
      });

      recommendations.push(recommendation);
    }

    const populatedRecommendations = await AdvisoryRecommendation.find({
      _id: { $in: recommendations.map(r => r._id) }
    }).populate('productId assessmentId');

    ResponseHandler.created(res, { recommendations: populatedRecommendations }, 'Recommendations generated successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Accept recommendation
// @route   PUT /api/recommendations/:id/accept
// @access  Private
exports.acceptRecommendation = async (req, res, next) => {
  try {
    const recommendation = await AdvisoryRecommendation.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { isAccepted: true },
      { new: true }
    ).populate('productId');

    if (!recommendation) {
      return ResponseHandler.notFound(res, 'Recommendation not found');
    }

    ResponseHandler.success(res, { recommendation }, 'Recommendation accepted');
  } catch (error) {
    next(error);
  }
};
