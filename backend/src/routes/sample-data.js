const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const transactionService = require('../services/transactionService');

const router = express.Router();

/**
 * Generate sample data for testing
 */
router.post('/generate', authenticateToken, async (req, res) => {
  try {
    // Sample transactions for the last 6 months
    const sampleTransactions = [
      // Income transactions
      { type: 'income', amount: 5000, category: 'Salary', description: 'Monthly salary', date: '2025-01-01' },
      { type: 'income', amount: 5000, category: 'Salary', description: 'Monthly salary', date: '2024-12-01' },
      { type: 'income', amount: 5000, category: 'Salary', description: 'Monthly salary', date: '2024-11-01' },
      { type: 'income', amount: 1200, category: 'Freelance', description: 'Web development project', date: '2025-01-15' },
      { type: 'income', amount: 800, category: 'Investment', description: 'Stock dividends', date: '2024-12-20' },
      
      // Expense transactions
      { type: 'expense', amount: 1200, category: 'Rent/Mortgage', description: 'Monthly rent', date: '2025-01-01' },
      { type: 'expense', amount: 1200, category: 'Rent/Mortgage', description: 'Monthly rent', date: '2024-12-01' },
      { type: 'expense', amount: 1200, category: 'Rent/Mortgage', description: 'Monthly rent', date: '2024-11-01' },
      
      { type: 'expense', amount: 450, category: 'Food & Dining', description: 'Groceries', date: '2025-01-05' },
      { type: 'expense', amount: 380, category: 'Food & Dining', description: 'Groceries', date: '2024-12-05' },
      { type: 'expense', amount: 420, category: 'Food & Dining', description: 'Groceries', date: '2024-11-05' },
      
      { type: 'expense', amount: 150, category: 'Transportation', description: 'Gas and parking', date: '2025-01-10' },
      { type: 'expense', amount: 140, category: 'Transportation', description: 'Gas and parking', date: '2024-12-10' },
      { type: 'expense', amount: 160, category: 'Transportation', description: 'Gas and parking', date: '2024-11-10' },
      
      { type: 'expense', amount: 200, category: 'Utilities', description: 'Electricity and water', date: '2025-01-03' },
      { type: 'expense', amount: 180, category: 'Utilities', description: 'Electricity and water', date: '2024-12-03' },
      { type: 'expense', amount: 220, category: 'Utilities', description: 'Electricity and water', date: '2024-11-03' },
      
      { type: 'expense', amount: 80, category: 'Entertainment', description: 'Movie tickets', date: '2025-01-12' },
      { type: 'expense', amount: 120, category: 'Entertainment', description: 'Concert tickets', date: '2024-12-15' },
      { type: 'expense', amount: 60, category: 'Entertainment', description: 'Streaming services', date: '2024-11-12' },
      
      { type: 'expense', amount: 300, category: 'Shopping', description: 'Clothing', date: '2025-01-08' },
      { type: 'expense', amount: 250, category: 'Shopping', description: 'Electronics', date: '2024-12-12' },
      { type: 'expense', amount: 180, category: 'Shopping', description: 'Home supplies', date: '2024-11-08' },
      
      { type: 'expense', amount: 150, category: 'Healthcare', description: 'Doctor visit', date: '2025-01-18' },
      { type: 'expense', amount: 80, category: 'Healthcare', description: 'Pharmacy', date: '2024-12-22' },
      { type: 'expense', amount: 200, category: 'Healthcare', description: 'Dental checkup', date: '2024-11-18' },
      
      { type: 'expense', amount: 120, category: 'Insurance', description: 'Car insurance', date: '2025-01-01' },
      { type: 'expense', amount: 120, category: 'Insurance', description: 'Car insurance', date: '2024-12-01' },
      { type: 'expense', amount: 120, category: 'Insurance', description: 'Car insurance', date: '2024-11-01' },
    ];

    // Insert sample transactions
    let insertedCount = 0;
    const promises = sampleTransactions.map(transaction => 
      transactionService.create({
        ...transaction,
        user_id: req.user.userId
      }).then(() => {
        insertedCount++;
      }).catch(err => {
        console.error('Error inserting sample transaction:', err);
      })
    );

    await Promise.all(promises);

    res.json({ 
      message: `Generated ${insertedCount} sample transactions`,
      count: insertedCount 
    });

  } catch (error) {
    console.error('Generate sample data error:', error);
    res.status(500).json({ 
      error: 'Failed to generate sample data',
      code: 'GENERATE_SAMPLE_DATA_ERROR'
    });
  }
});

module.exports = router;