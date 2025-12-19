const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database/moneylog.db');

/**
 * Find user by username
 */
const findByUsername = (username) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.get(
      'SELECT * FROM users WHERE username = ? AND is_active = 1',
      [username],
      (err, user) => {
        db.close();
        if (err) {
          reject(err);
        } else {
          resolve(user);
        }
      }
    );
  });
};

/**
 * Find user by ID
 */
const findById = (id) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.get(
      'SELECT id, username, name, currency, created_at, last_login FROM users WHERE id = ? AND is_active = 1',
      [id],
      (err, user) => {
        db.close();
        if (err) {
          reject(err);
        } else {
          resolve(user);
        }
      }
    );
  });
};

/**
 * Create new user
 */
const createUser = (userData) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.run(
      'INSERT INTO users (username, password, name, currency) VALUES (?, ?, ?, ?)',
      [userData.username, userData.password, userData.name, userData.currency],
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
 * Update user's last login timestamp
 */
const updateLastLogin = (userId) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.run(
      'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?',
      [userId],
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
 * Update user currency
 */
const updateCurrency = (userId, currency) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.run(
      'UPDATE users SET currency = ? WHERE id = ?',
      [currency, userId],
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

module.exports = {
  findByUsername,
  findById,
  createUser,
  updateLastLogin,
  updateCurrency
};