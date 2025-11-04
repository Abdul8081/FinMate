const express = require('express');
const router = express.Router();
const {
  getRecommendations,
  generateRecommendations,
  acceptRecommendation
} = require('../controllers/recommendationController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', getRecommendations);
router.post('/generate', generateRecommendations);
router.put('/:id/accept', acceptRecommendation);

module.exports = router;
