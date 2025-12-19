const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'moneylog.db');

const initDatabase = () => {
  // Ensure database directory exists
  const dbDir = path.dirname(dbPath);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  const db = new sqlite3.Database(dbPath);

  db.serialize(() => {
    // Enable foreign keys
    db.run('PRAGMA foreign_keys = ON');

    // Users table with enhanced security
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        name TEXT NOT NULL,
        currency TEXT DEFAULT 'USD',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_login DATETIME,
        is_active BOOLEAN DEFAULT 1
      )
    `);

    // Transactions table with better indexing
    db.run(`
      CREATE TABLE IF NOT EXISTS transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
        amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
        category TEXT NOT NULL,
        description TEXT,
        date DATE NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
      )
    `);

    // Categories table with user ownership
    db.run(`
      CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
        color TEXT DEFAULT '#6366f1',
        user_id INTEGER NULL,
        is_default BOOLEAN DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
      )
    `);

    // Currencies table
    db.run(`
      CREATE TABLE IF NOT EXISTS currencies (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        code TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        symbol TEXT NOT NULL,
        is_active BOOLEAN DEFAULT 1
      )
    `);

    // User sessions table for better auth management
    db.run(`
      CREATE TABLE IF NOT EXISTS user_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        token_hash TEXT NOT NULL,
        expires_at DATETIME NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        ip_address TEXT,
        user_agent TEXT,
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
      )
    `);

    // Create indexes for better performance
    db.run('CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id)');
    db.run('CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date)');
    db.run('CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type)');
    db.run('CREATE INDEX IF NOT EXISTS idx_categories_user_id ON categories(user_id)');
    db.run('CREATE INDEX IF NOT EXISTS idx_categories_type ON categories(type)');
    db.run('CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id)');
    db.run('CREATE INDEX IF NOT EXISTS idx_user_sessions_expires ON user_sessions(expires_at)');

    // Insert default categories
    db.run(`
      INSERT OR IGNORE INTO categories (name, type, color, is_default) VALUES
      ('Salary', 'income', '#10b981', 1),
      ('Freelance', 'income', '#059669', 1),
      ('Investment', 'income', '#0d9488', 1),
      ('Business', 'income', '#06b6d4', 1),
      ('Bonus', 'income', '#8b5cf6', 1),
      ('Food & Dining', 'expense', '#ef4444', 1),
      ('Transportation', 'expense', '#f97316', 1),
      ('Entertainment', 'expense', '#8b5cf6', 1),
      ('Utilities', 'expense', '#06b6d4', 1),
      ('Healthcare', 'expense', '#ec4899', 1),
      ('Shopping', 'expense', '#f59e0b', 1),
      ('Rent/Mortgage', 'expense', '#dc2626', 1),
      ('Insurance', 'expense', '#7c3aed', 1),
      ('Education', 'expense', '#0891b2', 1),
      ('Travel', 'expense', '#65a30d', 1)
    `);

    // Insert supported currencies
    db.run(`
      INSERT OR IGNORE INTO currencies (code, name, symbol) VALUES
      ('USD', 'US Dollar', '$'),
      ('EUR', 'Euro', '€'),
      ('GBP', 'British Pound', '£'),
      ('JPY', 'Japanese Yen', '¥'),
      ('CAD', 'Canadian Dollar', 'C$'),
      ('AUD', 'Australian Dollar', 'A$'),
      ('CHF', 'Swiss Franc', 'CHF'),
      ('CNY', 'Chinese Yuan', '¥'),
      ('INR', 'Indian Rupee', '₹'),
      ('BRL', 'Brazilian Real', 'R$'),
      ('KRW', 'South Korean Won', '₩'),
      ('MXN', 'Mexican Peso', '$'),
      ('SGD', 'Singapore Dollar', 'S$'),
      ('NZD', 'New Zealand Dollar', 'NZ$'),
      ('SEK', 'Swedish Krona', 'kr')
    `);

    // Create triggers for updated_at timestamps
    db.run(`
      CREATE TRIGGER IF NOT EXISTS update_users_timestamp 
      AFTER UPDATE ON users
      BEGIN
        UPDATE users SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
      END
    `);

    db.run(`
      CREATE TRIGGER IF NOT EXISTS update_transactions_timestamp 
      AFTER UPDATE ON transactions
      BEGIN
        UPDATE transactions SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
      END
    `);
  });

  db.close((err) => {
    if (err) {
      console.error('❌ Error closing database:', err);
    } else {
      console.log('✅ Database initialized successfully');
    }
  });
};

module.exports = { initDatabase, dbPath };