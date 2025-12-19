import React from 'react';

const Summary = ({ transactions, currency }) => {
  const getCurrencySymbol = (currencyCode) => {
    const symbols = {
      'USD': '$', 'EUR': '€', 'GBP': '£', 'JPY': '¥', 'CAD': 'C$',
      'AUD': 'A$', 'CHF': 'CHF', 'CNY': '¥', 'INR': '₹', 'BRL': 'R$'
    };
    return symbols[currencyCode] || currencyCode;
  };

  const calculateTotals = () => {
    const totals = transactions.reduce((acc, transaction) => {
      if (transaction.type === 'income') {
        acc.income += parseFloat(transaction.amount);
      } else {
        acc.expenses += parseFloat(transaction.amount);
      }
      return acc;
    }, { income: 0, expenses: 0 });

    totals.balance = totals.income - totals.expenses;
    return totals;
  };

  const { income, expenses, balance } = calculateTotals();
  const symbol = getCurrencySymbol(currency);

  return (
    <div className="summary">
      <h3>Summary</h3>
      <div className="summary-cards">
        <div className="summary-card income">
          <div className="summary-label">Total Income</div>
          <div className="summary-amount">+{symbol}{income.toFixed(2)}</div>
        </div>
        
        <div className="summary-card expense">
          <div className="summary-label">Total Expenses</div>
          <div className="summary-amount">-{symbol}{expenses.toFixed(2)}</div>
        </div>
        
        <div className={`summary-card balance ${balance >= 0 ? 'positive' : 'negative'}`}>
          <div className="summary-label">Balance</div>
          <div className="summary-amount">
            {balance >= 0 ? '+' : ''}{symbol}{balance.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;