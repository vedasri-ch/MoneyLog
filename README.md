# MoneyLog - Personal Finance Tracker

A comprehensive personal finance tracking application built with React, Node.js, and SQLite.

## Features

- **Secure Authentication**: Username/password login with JWT tokens
- **Multi-Currency Support**: 10+ currencies with proper symbols
- **Customizable Categories**: Add custom income/expense categories
- **Interactive Reports**: Beautiful charts and graphs for financial insights
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Balance**: Live calculation of income, expenses, and balance

## Reports & Analytics

- **Overview Dashboard**: Summary cards with key financial metrics
- **Expense Analysis**: Pie charts and bar charts for spending breakdown
- **Income Tracking**: Visual representation of income sources
- **Monthly Trends**: Line and bar charts showing financial trends over time
- **Daily Spending**: Track daily spending patterns
- **Time Filters**: View data by week, month, quarter, year, or all time

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI framework
- **Recharts** - Charts and graphs
- **Axios** - HTTP client
- **CSS3** - Styling with responsive design

## Project Structure

```
moneylog/
├── backend/     # Server-side application
├── frontend/    # Client-side application  
└── docs/        # Documentation
```

## How It Works

1. **User visits website** → Frontend shows login page
2. **User logs in** → Frontend sends request to Backend
3. **Backend checks password** → Sends back success/failure
4. **User adds transaction** → Frontend sends data to Backend
5. **Backend saves to database** → Confirms it was saved
6. **User views reports** → Frontend gets data from Backend and shows charts

## Usage

### Getting Started

1. **Register**: Create a new account with username, password, name, and preferred currency
2. **Login**: Sign in with your credentials
3. **Add Transactions**: Start tracking your income and expenses
4. **Customize Categories**: Add custom categories for better organization
5. **View Reports**: Analyze your financial data with interactive charts
6. **Manage Settings**: Update currency, add categories, or generate sample data

## Quick Start

```bash
# Install backend dependencies
cd backend && npm install

# Install frontend dependencies  
cd ../frontend && npm install

# Setup environment
cd ../backend && cp .env.example .env

# Start backend (in one terminal)
npm run dev

# Start frontend (in another terminal)
cd ../frontend && npm start
```

Open http://localhost:3000

## Documentation

- [Requirements](requirements.txt) - System requirements and dependencies
- [Setup Guide](docs/DETAILED_GUIDE.md) - Complete installation and setup instructions

