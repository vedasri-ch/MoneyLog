import React, { useState, useEffect } from 'react';

const SimpleReports = ({ transactions, currency }) => {
  const [filteredTransactions, setFilteredTransactions] = useState([]);

  useEffect(() => {
    console.log('SimpleReports - Received transactions:', transactions);
    setFilteredTransactions(transactions);
  }, [transactions]);

  const getCurrencySymbol = (currencyCode) => {
    const symbols = {
      'USD': '$', 'EUR': '€', 'GBP': '£', 'JPY': '¥', 'CAD': 'C$',
      'AUD': 'A$', 'CHF': 'CHF', 'CNY': '¥', 'INR': '₹', 'BRL': 'R$'
    };
    return symbols[currencyCode] || currencyCode;
  };

  const calculateStats = () => {
    const income = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
    
    const expenses = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    return {
      totalIncome: income,
      totalExpenses: expenses,
      netIncome: income - expenses,
      transactionCount: filteredTransactions.length
    };
  };

  const getCategoryData = (type) => {
    const categoryTotals = {};
    filteredTransactions
      .filter(t => t.type === type)
      .forEach(transaction => {
        if (categoryTotals[transaction.category]) {
          categoryTotals[transaction.category] += parseFloat(transaction.amount);
        } else {
          categoryTotals[transaction.category] = parseFloat(transaction.amount);
        }
      });

    return Object.entries(categoryTotals).map(([name, value]) => ({
      name,
      value: parseFloat(value.toFixed(2))
    })).sort((a, b) => b.value - a.value);
  };

  const stats = calculateStats();
  const symbol = getCurrencySymbol(currency);
  const expenseData = getCategoryData('expense');
  const incomeData = getCategoryData('income');

  return (
    <div className="simple-reports">
      <h2>Financial Reports (Debug Mode)</h2>
      
      <div className="debug-info">
        <p><strong>Total Transactions:</strong> {transactions.length}</p>
        <p><strong>Filtered Transactions:</strong> {filteredTransactions.length}</p>
        <p><strong>Currency:</strong> {currency}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card positive">
          <h4>Total Income</h4>
          <p>{symbol}{stats.totalIncome.toFixed(2)}</p>
        </div>
        <div className="stat-card negative">
          <h4>Total Expenses</h4>
          <p>{symbol}{stats.totalExpenses.toFixed(2)}</p>
        </div>
        <div className={`stat-card ${stats.netIncome >= 0 ? 'positive' : 'negative'}`}>
          <h4>Net Income</h4>
          <p>{symbol}{stats.netIncome.toFixed(2)}</p>
        </div>
        <div className="stat-card neutral">
          <h4>Transaction Count</h4>
          <p>{stats.transactionCount}</p>
        </div>
      </div>

      <div className="data-tables">
        <div className="table-container">
          <h3>Expense Categories</h3>
          {expenseData.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {expenseData.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{symbol}{item.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No expense data available</p>
          )}
        </div>

        <div className="table-container">
          <h3>Income Categories</h3>
          {incomeData.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {incomeData.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{symbol}{item.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No income data available</p>
          )}
        </div>
      </div>

      <div className="transactions-list">
        <h3>Recent Transactions</h3>
        {filteredTransactions.length > 0 ? (
          <div>
            {filteredTransactions.slice(0, 10).map((transaction, index) => (
              <div key={index} className={`transaction-item ${transaction.type}`}>
                <span>{transaction.date}</span>
                <span>{transaction.category}</span>
                <span>{transaction.description}</span>
                <span className={transaction.type}>
                  {transaction.type === 'income' ? '+' : '-'}{symbol}{transaction.amount}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p>No transactions available</p>
        )}
      </div>
    </div>
  );
};

export default SimpleReports;