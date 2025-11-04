const express = require('express');
const router = express.Router();
const { register, login, logout, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { userValidation } = require('../middleware/validator');

router.post('/register', userValidation.register, register);
router.post('/login', userValidation.login, login);
router.post('/logout', protect, logout);
router.get('/me', protect, getMe);

module.exports = router;
