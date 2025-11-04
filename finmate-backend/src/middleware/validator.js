const { body, param, query, validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// User validation rules
const userValidation = {
  register: [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    validate
  ],
  login: [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
    validate
  ]
};

// Transaction validation rules
const transactionValidation = {
  create: [
    body('transactionDate').isISO8601().withMessage('Valid date is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('amount').isFloat({ min: 0 }).withMessage('Amount must be a positive number'),
    body('category').isIn([
      'Mandatory/Utility',
      'Non-Mandatory (Food/Grocery/Households)',
      'Luxury/Discretionary',
      'Investment/Savings',
      'Travel',
      'Adjustment (Refunds/Reversals)'
    ]).withMessage('Invalid category'),
    validate
  ]
};

// Risk assessment validation rules
const riskAssessmentValidation = {
  create: [
    body('age').isInt({ min: 18, max: 100 }).withMessage('Age must be between 18 and 100'),
    body('monthlyIncome').isFloat({ min: 0 }).withMessage('Monthly income must be positive'),
    body('emiBurdenPercentage').isFloat({ min: 0, max: 100 }).withMessage('EMI burden must be between 0 and 100'),
    body('jobType').isIn(['stable', 'moderate', 'variable']).withMessage('Invalid job type'),
    body('growthPreference').isIn(['low', 'medium', 'high']).withMessage('Invalid growth preference'),
    validate
  ]
};

module.exports = {
  validate,
  userValidation,
  transactionValidation,
  riskAssessmentValidation
};
