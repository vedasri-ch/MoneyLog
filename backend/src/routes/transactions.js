const express = require('express');
const { validateTransaction } = require('../middleware/validation');
const { authenticateToken } = require('../middleware/auth');
const transactionController = require('../controllers/transactionController');
const categoryController = require('../controllers/categoryController');
const userController = require('../controllers/userController');

const router = express.Router();

// Transaction routes
router.get('/', authenticateToken, transactionController.getTransactions);
router.post('/', authenticateToken, validateTransaction, transactionController.createTransaction);
router.put('/:id', authenticateToken, validateTransaction, transactionController.updateTransaction);
router.delete('/:id', authenticateToken, transactionController.deleteTransaction);
router.get('/statistics', authenticateToken, transactionController.getStatistics);

// Category routes (nested under transactions for backward compatibility)
router.get('/categories', authenticateToken, categoryController.getCategories);
router.post('/categories', authenticateToken, categoryController.createCategory);

// Currency routes (nested under transactions for backward compatibility)
router.get('/currencies', categoryController.getCurrencies);

// User profile routes (nested under transactions for backward compatibility)
router.get('/profile', authenticateToken, userController.getProfile);
router.put('/profile/currency', authenticateToken, userController.updateCurrency);

module.exports = router;