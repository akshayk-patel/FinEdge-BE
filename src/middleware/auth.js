const { UnauthorizedError } = require('../utils/errors');

// Simple mock JWT authentication middleware
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new UnauthorizedError('No token provided'));
  }

  const token = authHeader.split(' ')[1];

  try {
    // Decode mock JWT (base64 encoded JSON)
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString('utf-8'));

    // Check if token is expired
    if (decoded.exp && decoded.exp < Date.now()) {
      return next(new UnauthorizedError('Token expired'));
    }

    // Attach user info to request
    req.user = {
      userId: decoded.userId,
      email: decoded.email
    };

    next();
  } catch (error) {
    return next(new UnauthorizedError('Invalid token'));
  }
};

// Optional authentication - doesn't fail if no token
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next();
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString('utf-8'));
    
    if (decoded.exp && decoded.exp >= Date.now()) {
      req.user = {
        userId: decoded.userId,
        email: decoded.email
      };
    }
  } catch (error) {
    // Ignore invalid tokens in optional auth
  }

  next();
};

module.exports = {
  authenticate,
  optionalAuth
};

