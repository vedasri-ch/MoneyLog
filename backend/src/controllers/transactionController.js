const transactionService = require('../services/transactionService');

/**
 * Get all transactions for user
 */
const getTransactions = async (req, res) => {
  try {
    const transactions = await transactionService.getByUserId(req.user.userId);
    res.json(transactions);
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch transactions',
      code: 'FETCH_TRANSACTIONS_ERROR'
    });
  }
};

/**
 * Create new transaction
 */
const createTransaction = async (req, res) => {
  try {
    const transactionData = {
      ...req.body,
      user_id: req.user.userId
    };
    
    const transactionId = await transactionService.create(transactionData);
    
    res.status(201).json({ 
      id: transactionId, 
      message: 'Transaction created successfully' 
    });
  } catch (error) {
    console.error('Create transaction error:', error);
    res.status(500).json({ 
      error: 'Failed to create transaction',
      code: 'CREATE_TRANSACTION_ERROR'
    });
  }
};

/**
 * Update transaction
 */
const updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const transactionData = req.body;
    
    const changes = await transactionService.update(id, req.user.userId, transactionData);
    
    if (changes === 0) {
      return res.status(404).json({ 
        error: 'Transaction not found or not authorized',
        code: 'TRANSACTION_NOT_FOUND'
      });
    }
    
    res.json({ message: 'Transaction updated successfully' });
  } catch (error) {
    console.error('Update transaction error:', error);
    res.status(500).json({ 
      error: 'Failed to update transaction',
      code: 'UPDATE_TRANSACTION_ERROR'
    });
  }
};

/**
 * Delete transaction
 */
const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    
    const changes = await transactionService.delete(id, req.user.userId);
    
    if (changes === 0) {
      return res.status(404).json({ 
        error: 'Transaction not found or not authorized',
        code: 'TRANSACTION_NOT_FOUND'
      });
    }
    
    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error('Delete transaction error:', error);
    res.status(500).json({ 
      error: 'Failed to delete transaction',
      code: 'DELETE_TRANSACTION_ERROR'
    });
  }
};

/**
 * Get transaction statistics
 */
const getStatistics = async (req, res) => {
  try {
    const stats = await transactionService.getStatistics(req.user.userId);
    res.json(stats);
  } catch (error) {
    console.error('Get statistics error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch statistics',
      code: 'FETCH_STATISTICS_ERROR'
    });
  }
};

module.exports = {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getStatistics
};