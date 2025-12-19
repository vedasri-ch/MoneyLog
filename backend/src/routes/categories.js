const express = require('express');
const { validateCategory } = require('../middleware/validation');
const { authenticateToken } = require('../middleware/auth');
const categoryController = require('../controllers/categoryController');

const router = express.Router();

// Get all categories (default + user custom)
router.get('/', authenticateToken, categoryController.getCategories);

// Create custom category
router.post('/', authenticateToken, validateCategory, categoryController.createCategory);

// Delete custom category
router.delete('/:id', authenticateToken, categoryController.deleteCategory);

// Get all supported currencies
router.get('/currencies', categoryController.getCurrencies);

module.exports = router;