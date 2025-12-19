const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database/moneylog.db');

/**
 * Get all transactions for a user
 */
const getByUserId = (userId) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.all(
      'SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC, created_at DESC',
      [userId],
      (err, transactions) => {
        db.close();
        if (err) {
          reject(err);
        } else {
          resolve(transactions);
        }
      }
    );
  });
};

/**
 * Create new transaction
 */
const create = (transactionData) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.run(
      'INSERT INTO transactions (user_id, type, amount, category, description, date) VALUES (?, ?, ?, ?, ?, ?)',
      [
        transactionData.user_id,
        transactionData.type,
        transactionData.amount,
        transactionData.category,
        transactionData.description || null,
        transactionData.date
      ],
      function(err) {
        db.close();
        if (err) {
          reject(err);
        } else {
          resolve(this.lastID);
        }
      }
    );
  });
};

/**
 * Update transaction
 */
const update = (transactionId, userId, transactionData) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.run(
      'UPDATE transactions SET type = ?, amount = ?, category = ?, description = ?, date = ? WHERE id = ? AND user_id = ?',
      [
        transactionData.type,
        transactionData.amount,
        transactionData.category,
        transactionData.description || null,
        transactionData.date,
        transactionId,
        userId
      ],
      function(err) {
        db.close();
        if (err) {
          reject(err);
        } else {
          resolve(this.changes);
        }
      }
    );
  });
};

/**
 * Delete transaction
 */
const deleteTransaction = (transactionId, userId) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.run(
      'DELETE FROM transactions WHERE id = ? AND user_id = ?',
      [transactionId, userId],
      function(err) {
        db.close();
        if (err) {
          reject(err);
        } else {
          resolve(this.changes);
        }
      }
    );
  });
};

/**
 * Get transaction statistics for user
 */
const getStatistics = (userId) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.get(`
      SELECT 
        COUNT(*) as total_transactions,
        SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as total_income,
        SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as total_expenses,
        AVG(CASE WHEN type = 'expense' THEN amount ELSE NULL END) as avg_expense,
        MAX(amount) as max_transaction,
        MIN(amount) as min_transaction
      FROM transactions 
      WHERE user_id = ?
    `, [userId], (err, stats) => {
      db.close();
      if (err) {
        reject(err);
      } else {
        resolve({
          ...stats,
          net_income: (stats.total_income || 0) - (stats.total_expenses || 0)
        });
      }
    });
  });
};

/**
 * Get transactions by date range
 */
const getByDateRange = (userId, startDate, endDate) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.all(
      'SELECT * FROM transactions WHERE user_id = ? AND date BETWEEN ? AND ? ORDER BY date DESC',
      [userId, startDate, endDate],
      (err, transactions) => {
        db.close();
        if (err) {
          reject(err);
        } else {
          resolve(transactions);
        }
      }
    );
  });
};

module.exports = {
  getByUserId,
  create,
  update,
  delete: deleteTransaction,
  getStatistics,
  getByDateRange
};