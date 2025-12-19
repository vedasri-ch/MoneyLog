const path = require('path');

const config = {
  development: {
    dialect: 'sqlite',
    storage: path.join(__dirname, '../database/moneylog.db'),
    logging: console.log
  },
  test: {
    dialect: 'sqlite',
    storage: ':memory:',
    logging: false
  },
  production: {
    dialect: 'sqlite',
    storage: process.env.DB_PATH || path.join(__dirname, '../database/moneylog.db'),
    logging: false
  }
};

const environment = process.env.NODE_ENV || 'development';

module.exports = config[environment];