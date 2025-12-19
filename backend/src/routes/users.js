const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const userController = require('../controllers/userController');

const router = express.Router();

// Get user profile
router.get('/profile', authenticateToken, userController.getProfile);

// Update user currency
router.put('/currency', authenticateToken, userController.updateCurrency);

// Update user profile
router.put('/profile', authenticateToken, userController.updateProfile);

module.exports = router;