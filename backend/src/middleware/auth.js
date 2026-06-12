const { verifyAccessToken } = require('../utils/jwt');
const User = require('../models/User');
const { AppError } = require('./errorHandler');

// Protect routes — must be logged in
const protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies?.accessToken) {
      token = req.cookies.accessToken;
    }

    if (!token) return next(new AppError('Not authorized. No token provided.', 401));

    const decoded = verifyAccessToken(token);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) return next(new AppError('User no longer exists.', 401));
    if (user.isSuspended) return next(new AppError('Your account has been suspended. Contact admin.', 403));
    if (!user.isActive) return next(new AppError('Your account is not active.', 403));

    req.user = user;
    next();
  } catch (err) {
    next(new AppError('Not authorized. Token invalid.', 401));
  }
};

// Authorize specific roles
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new AppError(`Role '${req.user.role}' is not authorized to access this resource.`, 403));
    }
    next();
  };
};

// Optional auth — doesn't fail if no token
const optionalAuth = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization?.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }
    if (token) {
      const decoded = verifyAccessToken(token);
      req.user = await User.findById(decoded.id).select('-password');
    }
  } catch {
    // ignore
  }
  next();
};

module.exports = { protect, authorize, optionalAuth };
