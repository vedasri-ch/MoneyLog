/**
 * Validation middleware for request data
 */

const validateRegistration = (req, res, next) => {
  const { username, password, name, currency } = req.body;
  const errors = [];

  // Username validation
  if (!username || typeof username !== 'string') {
    errors.push('Username is required');
  } else if (username.trim().length < 3) {
    errors.push('Username must be at least 3 characters long');
  } else if (username.trim().length > 50) {
    errors.push('Username must be less than 50 characters');
  } else if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) {
    errors.push('Username can only contain letters, numbers, and underscores');
  }

  // Password validation
  if (!password || typeof password !== 'string') {
    errors.push('Password is required');
  } else if (password.length < 6) {
    errors.push('Password must be at least 6 characters long');
  } else if (password.length > 128) {
    errors.push('Password must be less than 128 characters');
  }

  // Name validation
  if (!name || typeof name !== 'string') {
    errors.push('Name is required');
  } else if (name.trim().length < 1) {
    errors.push('Name cannot be empty');
  } else if (name.trim().length > 100) {
    errors.push('Name must be less than 100 characters');
  }

  // Currency validation (optional)
  if (currency && typeof currency !== 'string') {
    errors.push('Currency must be a string');
  } else if (currency && currency.length !== 3) {
    errors.push('Currency must be a 3-letter code (e.g., USD, EUR)');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { username, password } = req.body;
  const errors = [];

  if (!username || typeof username !== 'string') {
    errors.push('Username is required');
  }

  if (!password || typeof password !== 'string') {
    errors.push('Password is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

const validateTransaction = (req, res, next) => {
  const { type, amount, category, date } = req.body;
  const errors = [];

  // Type validation
  if (!type || !['income', 'expense'].includes(type)) {
    errors.push('Type must be either "income" or "expense"');
  }

  // Amount validation
  if (!amount || typeof amount !== 'number') {
    errors.push('Amount is required and must be a number');
  } else if (amount <= 0) {
    errors.push('Amount must be greater than 0');
  } else if (amount > 999999999.99) {
    errors.push('Amount is too large');
  }

  // Category validation
  if (!category || typeof category !== 'string') {
    errors.push('Category is required');
  } else if (category.trim().length === 0) {
    errors.push('Category cannot be empty');
  }

  // Date validation
  if (!date || typeof date !== 'string') {
    errors.push('Date is required');
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.push('Date must be in YYYY-MM-DD format');
  } else if (isNaN(Date.parse(date))) {
    errors.push('Date must be a valid date');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

const validateCategory = (req, res, next) => {
  const { name, type, color } = req.body;
  const errors = [];

  // Name validation
  if (!name || typeof name !== 'string') {
    errors.push('Category name is required');
  } else if (name.trim().length === 0) {
    errors.push('Category name cannot be empty');
  } else if (name.trim().length > 50) {
    errors.push('Category name must be less than 50 characters');
  }

  // Type validation
  if (!type || !['income', 'expense'].includes(type)) {
    errors.push('Type must be either "income" or "expense"');
  }

  // Color validation (optional)
  if (color && (typeof color !== 'string' || !/^#[0-9A-Fa-f]{6}$/.test(color))) {
    errors.push('Color must be a valid hex color code (e.g., #FF0000)');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

module.exports = {
  validateRegistration,
  validateLogin,
  validateTransaction,
  validateCategory
};