const express = require('express');
const router = express.Router();
const {
  createRiskAssessment,
  getLatestAssessment,
  getAllAssessments
} = require('../controllers/riskAssessmentController');
const { protect } = require('../middleware/auth');
const { riskAssessmentValidation } = require('../middleware/validator');

router.use(protect);

router.route('/')
  .get(getAllAssessments)
  .post(riskAssessmentValidation.create, createRiskAssessment);

router.get('/latest', getLatestAssessment);

module.exports = router;
