const bcrypt = require('bcryptjs');
const { generateToken } = require('../middleware/auth');
const userService = require('../services/userService');

/**
 * Register a new user
 */
const register = async (req, res) => {
  try {
    console.log('Registration attempt:', req.body);
    const { username, password, name, currency } = req.body;
    
    // Check if user already exists
    const existingUser = await userService.findByUsername(username.trim());
    if (existingUser) {
      console.log('User already exists:', username);
      return res.status(400).json({ 
        error: 'Username already exists',
        code: 'USERNAME_EXISTS'
      });
    }

    console.log('Creating new user...');
    // Hash password
    const hashedPassword = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS) || 10);
    
    // Create user
    const userId = await userService.createUser({
      username: username.trim(),
      password: hashedPassword,
      name: name.trim(),
      currency: currency || 'USD'
    });

    console.log('User created with ID:', userId);

    // Generate JWT token
    const token = generateToken({
      userId,
      username: username.trim()
    });

    console.log('Registration successful for:', username);

    // Return user data (without password)
    res.status(201).json({
      token,
      user: {
        id: userId,
        username: username.trim(),
        name: name.trim(),
        currency: currency || 'USD'
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      error: 'Registration failed',
      code: 'REGISTRATION_ERROR'
    });
  }
};

/**
 * Login existing user
 */
const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Find user
    const user = await userService.findByUsername(username.trim());
    if (!user) {
      return res.status(401).json({ 
        error: 'Invalid username or password',
        code: 'INVALID_CREDENTIALS'
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ 
        error: 'Invalid username or password',
        code: 'INVALID_CREDENTIALS'
      });
    }

    // Update last login
    await userService.updateLastLogin(user.id);

    // Generate JWT token
    const token = generateToken({
      userId: user.id,
      username: user.username
    });

    // Return user data (without password)
    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        currency: user.currency
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      error: 'Login failed',
      code: 'LOGIN_ERROR'
    });
  }
};

/**
 * Get current user profile
 */
const getProfile = async (req, res) => {
  try {
    const user = await userService.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ 
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    res.json({
      id: user.id,
      username: user.username,
      name: user.name,
      currency: user.currency,
      created_at: user.created_at,
      last_login: user.last_login
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ 
      error: 'Failed to get profile',
      code: 'PROFILE_ERROR'
    });
  }
};

module.exports = {
  register,
  login,
  getProfile
};