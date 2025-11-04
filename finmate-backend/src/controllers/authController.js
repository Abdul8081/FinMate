const User = require('../models/User');
const UserSession = require('../models/UserSession');
const { generateToken } = require('../config/jwt');
const ResponseHandler = require('../utils/responseHandler');

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, monthlyIncome, phone } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return ResponseHandler.badRequest(res, 'Email already registered');
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      monthlyIncome,
      phone
    });

    // Generate token
    const token = generateToken(user._id);

    // Create session
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
    await UserSession.create({
      userId: user._id,
      sessionToken: token,
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
      expiresAt
    });

    ResponseHandler.created(res, {
      user,
      token
    }, 'User registered successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user and include password
    const user = await User.findOne({ email }).select('+password');

    if (!user || !user.isActive) {
      return ResponseHandler.unauthorized(res, 'Invalid credentials');
    }

    // Check password
    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
      return ResponseHandler.unauthorized(res, 'Invalid credentials');
    }

    // Generate token
    const token = generateToken(user._id);

    // Create session
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await UserSession.create({
      userId: user._id,
      sessionToken: token,
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
      expiresAt
    });

    // Remove password from response
    user.password = undefined;

    ResponseHandler.success(res, {
      user,
      token
    }, 'Login successful');
  } catch (error) {
    next(error);
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
exports.logout = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (token) {
      await UserSession.findOneAndUpdate(
        { sessionToken: token },
        { isActive: false }
      );
    }

    ResponseHandler.success(res, null, 'Logout successful');
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    ResponseHandler.success(res, { user });
  } catch (error) {
    next(error);
  }
};
