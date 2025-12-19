import React, { useState, useEffect } from 'react';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, LineChart, Line, ResponsiveContainer
} from 'recharts';

const Reports = ({ transactions, currency }) => {
  const [reportType, setReportType] = useState('overview');
  const [timeRange, setTimeRange] = useState('month');
  const [filteredTransactions, setFilteredTransactions] = useState([]);

  useEffect(() => {
    filterTransactionsByTimeRange();
  }, [transactions, timeRange]);

  const getCurrencySymbol = (currencyCode) => {
    const symbols = {
      'USD': '$', 'EUR': '€', 'GBP': '£', 'JPY': '¥', 'CAD': 'C$',
      'AUD': 'A$', 'CHF': 'CHF', 'CNY': '¥', 'INR': '₹', 'BRL': 'R$'
    };
    return symbols[currencyCode] || currencyCode;
  };

  const filterTransactionsByTimeRange = () => {
    console.log('Filtering transactions:', transactions.length, 'transactions');
    const now = new Date();
    let startDate;

    switch (timeRange) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'quarter':
        const quarterStart = Math.floor(now.getMonth() / 3) * 3;
        startDate = new Date(now.getFullYear(), quarterStart, 1);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      case 'all':
      default:
        startDate = new Date(0);
        break;
    }

    console.log('Date range:', timeRange, 'Start date:', startDate);

    const filtered = transactions.filter(transaction => 
      new Date(transaction.date) >= startDate
    );
    
    console.log('Filtered transactions:', filtered.length);
    setFilteredTransactions(filtered);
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

  const getMonthlyTrends = () => {
    const monthlyData = {};
    
    filteredTransactions.forEach(transaction => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { month: monthKey, income: 0, expenses: 0 };
      }
      
      if (transaction.type === 'income') {
        monthlyData[monthKey].income += parseFloat(transaction.amount);
      } else {
        monthlyData[monthKey].expenses += parseFloat(transaction.amount);
      }
    });

    return Object.values(monthlyData)
      .sort((a, b) => a.month.localeCompare(b.month))
      .map(item => ({
        ...item,
        income: parseFloat(item.income.toFixed(2)),
        expenses: parseFloat(item.expenses.toFixed(2)),
        net: parseFloat((item.income - item.expenses).toFixed(2))
      }));
  };

  const getDailySpending = () => {
    const dailyData = {};
    const last30Days = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    
    filteredTransactions
      .filter(t => t.type === 'expense' && new Date(t.date) >= last30Days)
      .forEach(transaction => {
        const date = transaction.date;
        if (!dailyData[date]) {
          dailyData[date] = 0;
        }
        dailyData[date] += parseFloat(transaction.amount);
      });

    return Object.entries(dailyData)
      .map(([date, amount]) => ({
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        amount: parseFloat(amount.toFixed(2))
      }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const getOverviewStats = () => {
    const income = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
    
    const expenses = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const avgDaily = expenses / Math.max(1, 
      Math.ceil((Date.now() - new Date(Math.min(...filteredTransactions.map(t => new Date(t.date)))).getTime()) / (1000 * 60 * 60 * 24))
    );

    return {
      totalIncome: income,
      totalExpenses: expenses,
      netIncome: income - expenses,
      avgDailySpending: avgDaily,
      transactionCount: filteredTransactions.length
    };
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF7C7C'];

  const expenseData = getCategoryData('expense');
  const incomeData = getCategoryData('income');
  const monthlyTrends = getMonthlyTrends();
  const dailySpending = getDailySpending();
  const stats = getOverviewStats();
  const symbol = getCurrencySymbol(currency);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="label">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {symbol}{entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="reports">
      <div className="reports-header">
        <h2>Financial Reports</h2>
        <div className="reports-controls">
          <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
            <option value="week">Last Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
            <option value="all">All Time</option>
          </select>
          
          <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
            <option value="overview">Overview</option>
            <option value="expenses">Expense Breakdown</option>
            <option value="income">Income Breakdown</option>
            <option value="trends">Monthly Trends</option>
            <option value="daily">Daily Spending</option>
          </select>
        </div>
      </div>

      {reportType === 'overview' && (
        <div className="overview-report">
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
              <h4>Avg Daily Spending</h4>
              <p>{symbol}{stats.avgDailySpending.toFixed(2)}</p>
            </div>
          </div>
          
          <div className="charts-grid">
            <div className="chart-container">
              <h3>Expense Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={expenseData.slice(0, 8)}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {expenseData.slice(0, 8).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${symbol}${value}`, 'Amount']} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-container">
              <h3>Monthly Trends</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line type="monotone" dataKey="income" stroke="#00C49F" strokeWidth={2} />
                  <Line type="monotone" dataKey="expenses" stroke="#FF8042" strokeWidth={2} />
                  <Line type="monotone" dataKey="net" stroke="#8884D8" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {reportType === 'expenses' && (
        <div className="expense-report">
          <div className="charts-grid">
            <div className="chart-container">
              <h3>Expense Categories (Pie Chart)</h3>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={expenseData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value, percent }) => `${name}: ${symbol}${value} (${(percent * 100).toFixed(1)}%)`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {expenseData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${symbol}${value}`, 'Amount']} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-container">
              <h3>Expense Categories (Bar Chart)</h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={expenseData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={100} />
                  <Tooltip formatter={(value) => [`${symbol}${value}`, 'Amount']} />
                  <Bar dataKey="value" fill="#FF8042" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {reportType === 'income' && (
        <div className="income-report">
          <div className="charts-grid">
            <div className="chart-container">
              <h3>Income Sources (Pie Chart)</h3>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={incomeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value, percent }) => `${name}: ${symbol}${value} (${(percent * 100).toFixed(1)}%)`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {incomeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${symbol}${value}`, 'Amount']} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-container">
              <h3>Income Sources (Bar Chart)</h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={incomeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${symbol}${value}`, 'Amount']} />
                  <Bar dataKey="value" fill="#00C49F" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {reportType === 'trends' && (
        <div className="trends-report">
          <div className="chart-container full-width">
            <h3>Monthly Income vs Expenses Trend</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="income" fill="#00C49F" name="Income" />
                <Bar dataKey="expenses" fill="#FF8042" name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container full-width">
            <h3>Net Income Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="net" 
                  stroke="#8884D8" 
                  strokeWidth={3}
                  dot={{ fill: '#8884D8', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {reportType === 'daily' && (
        <div className="daily-report">
          <div className="chart-container full-width">
            <h3>Daily Spending (Last 30 Days)</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={dailySpending}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value) => [`${symbol}${value}`, 'Amount']} />
                <Bar dataKey="amount" fill="#FF8042" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {filteredTransactions.length === 0 && (
        <div className="no-data">
          <p>No transactions found for the selected time range.</p>
          <p>Add some transactions to see your financial reports!</p>
        </div>
      )}
    </div>
  );
};

export default Reports;