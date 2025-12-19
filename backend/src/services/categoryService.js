const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database/moneylog.db');

/**
 * Get categories for user (default + custom)
 */
const getByUserId = (userId) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.all(
      'SELECT * FROM categories WHERE is_default = 1 OR user_id = ? ORDER BY type, name',
      [userId],
      (err, categories) => {
        db.close();
        if (err) {
          reject(err);
        } else {
          resolve(categories);
        }
      }
    );
  });
};

/**
 * Create custom category
 */
const create = (categoryData) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.run(
      'INSERT INTO categories (name, type, color, user_id, is_default) VALUES (?, ?, ?, ?, 0)',
      [
        categoryData.name.trim(),
        categoryData.type,
        categoryData.color || '#6366f1',
        categoryData.user_id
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
 * Delete custom category (only user's own categories)
 */
const deleteCategory = (categoryId, userId) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.run(
      'DELETE FROM categories WHERE id = ? AND user_id = ? AND is_default = 0',
      [categoryId, userId],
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
 * Get all supported currencies
 */
const getCurrencies = () => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.all(
      'SELECT * FROM currencies WHERE is_active = 1 ORDER BY name',
      (err, currencies) => {
        db.close();
        if (err) {
          reject(err);
        } else {
          resolve(currencies);
        }
      }
    );
  });
};

/**
 * Get categories by type
 */
const getByType = (userId, type) => {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);
    
    db.all(
      'SELECT * FROM categories WHERE (is_default = 1 OR user_id = ?) AND type = ? ORDER BY name',
      [userId, type],
      (err, categories) => {
        db.close();
        if (err) {
          reject(err);
        } else {
          resolve(categories);
        }
      }
    );
  });
};

module.exports = {
  getByUserId,
  create,
  delete: deleteCategory,
  getCurrencies,
  getByType
};