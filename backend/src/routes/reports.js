const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const transactionService = require('../services/transactionService');

const router = express.Router();

/**
 * Get financial summary/statistics
 */
router.get('/summary', authenticateToken, async (req, res) => {
  try {
    const stats = await transactionService.getStatistics(req.user.userId);
    res.json(stats);
  } catch (error) {
    console.error('Get summary error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch summary',
      code: 'FETCH_SUMMARY_ERROR'
    });
  }
});

/**
 * Get transactions by date range for reports
 */
router.get('/transactions', authenticateToken, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    if (!startDate || !endDate) {
      return res.status(400).json({ 
        error: 'Start date and end date are required',
        code: 'MISSING_DATE_RANGE'
      });
    }

    const transactions = await transactionService.getByDateRange(
      req.user.userId, 
      startDate, 
      endDate
    );
    
    res.json(transactions);
  } catch (error) {
    console.error('Get transactions by date range error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch transactions',
      code: 'FETCH_TRANSACTIONS_ERROR'
    });
  }
});

module.exports = router;