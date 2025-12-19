import React from 'react';

const TransactionList = ({ transactions, currency }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getCurrencySymbol = (currencyCode) => {
    const symbols = {
      'USD': '$', 'EUR': '€', 'GBP': '£', 'JPY': '¥', 'CAD': 'C$',
      'AUD': 'A$', 'CHF': 'CHF', 'CNY': '¥', 'INR': '₹', 'BRL': 'R$'
    };
    return symbols[currencyCode] || currencyCode;
  };

  const formatAmount = (amount, type) => {
    const symbol = getCurrencySymbol(currency);
    const formatted = Math.abs(amount).toFixed(2);
    return type === 'income' ? `+${symbol}${formatted}` : `-${symbol}${formatted}`;
  };

  return (
    <div className="transaction-list">
      <h3>Recent Transactions</h3>
      {transactions.length === 0 ? (
        <p className="no-transactions">No transactions yet. Add your first transaction!</p>
      ) : (
        <div className="transactions">
          {transactions.map(transaction => (
            <div key={transaction.id} className={`transaction-item ${transaction.type}`}>
              <div className="transaction-info">
                <div className="transaction-category">{transaction.category}</div>
                <div className="transaction-description">{transaction.description}</div>
                <div className="transaction-date">{formatDate(transaction.date)}</div>
              </div>
              <div className={`transaction-amount ${transaction.type}`}>
                {formatAmount(transaction.amount, transaction.type)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionList;