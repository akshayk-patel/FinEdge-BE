const { ValidationError } = require('../utils/errors');

// Validate transaction input
const validateTransaction = (req, res, next) => {
  const { type, amount } = req.body;
  const errors = [];

  if (!type || !['income', 'expense'].includes(type)) {
    errors.push('Type must be either "income" or "expense"');
  }

  if (amount === undefined || amount === null) {
    errors.push('Amount is required');
  } else if (typeof amount !== 'number' || amount <= 0) {
    errors.push('Amount must be a positive number');
  }

  if (errors.length > 0) {
    return next(new ValidationError(errors.join(', ')));
  }

  next();
};

// Validate user registration input
const validateUser = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters');
  }

  if (!email || !isValidEmail(email)) {
    errors.push('Valid email is required');
  }

  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  if (errors.length > 0) {
    return next(new ValidationError(errors.join(', ')));
  }

  next();
};

// Validate budget input
const validateBudget = (req, res, next) => {
  const { userId, month, year, monthlyGoal } = req.body;
  const errors = [];

  if (!userId) {
    errors.push('User ID is required');
  }

  if (!month || month < 1 || month > 12) {
    errors.push('Month must be between 1 and 12');
  }

  if (!year || year < 2000 || year > 2100) {
    errors.push('Valid year is required');
  }

  if (!monthlyGoal || typeof monthlyGoal !== 'number' || monthlyGoal <= 0) {
    errors.push('Monthly goal must be a positive number');
  }

  if (errors.length > 0) {
    return next(new ValidationError(errors.join(', ')));
  }

  next();
};

// Validate login input
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || !isValidEmail(email)) {
    errors.push('Valid email is required');
  }

  if (!password) {
    errors.push('Password is required');
  }

  if (errors.length > 0) {
    return next(new ValidationError(errors.join(', ')));
  }

  next();
};

// Helper function to validate email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

module.exports = {
  validateTransaction,
  validateUser,
  validateBudget,
  validateLogin
};

