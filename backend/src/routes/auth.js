const express = require('express');
const { validateRegistration, validateLogin } = require('../middleware/validation');
const { authenticateToken } = require('../middleware/auth');
const authController = require('../controllers/authController');

const router = express.Router();

// Register new user
router.post('/register', validateRegistration, authController.register);

// Login existing user
router.post('/login', validateLogin, authController.login);

// Get current user profile
router.get('/profile', authenticateToken, authController.getProfile);

module.exports = router;