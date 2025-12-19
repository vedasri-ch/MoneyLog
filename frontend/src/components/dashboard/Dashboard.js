import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TransactionForm from '../transactions/TransactionForm';
import TransactionList from '../transactions/TransactionList';
import Summary from '../transactions/Summary';
import Settings from '../settings/Settings';
import FixedReports from '../reports/FixedReports';

const Dashboard = ({ user, token, onLogout }) => {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [userProfile, setUserProfile] = useState(user);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    fetchTransactions();
    fetchCategories();
    fetchUserProfile();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/transactions', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTransactions(response.data);
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/transactions/categories', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCategories(response.data);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const fetchUserProfile = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/transactions/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUserProfile(response.data);
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
    }
  };

  const addTransaction = async (transactionData) => {
    try {
      await axios.post('http://localhost:5000/api/transactions', transactionData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTransactions(); // Refresh the list
    } catch (error) {
      console.error('Failed to add transaction:', error);
      throw error;
    }
  };

  const addCategory = async (categoryData) => {
    try {
      await axios.post('http://localhost:5000/api/transactions/categories', categoryData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchCategories(); // Refresh categories
    } catch (error) {
      console.error('Failed to add category:', error);
      throw error;
    }
  };

  const updateCurrency = async (currency) => {
    try {
      await axios.put('http://localhost:5000/api/transactions/profile/currency', 
        { currency }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUserProfile({ ...userProfile, currency });
    } catch (error) {
      console.error('Failed to update currency:', error);
      throw error;
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>MoneyLog</h1>
        <nav className="dashboard-nav">
          <button 
            className={activeTab === 'dashboard' ? 'active' : ''}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={activeTab === 'reports' ? 'active' : ''}
            onClick={() => setActiveTab('reports')}
          >
            Reports
          </button>
          <button 
            className={activeTab === 'settings' ? 'active' : ''}
            onClick={() => setActiveTab('settings')}
          >
            Settings
          </button>
        </nav>
        <div className="user-info">
          <span>Welcome, {userProfile.name}</span>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </header>

      <div className="dashboard-content">
        {activeTab === 'dashboard' && (
          <>
            <div className="left-panel">
              <Summary transactions={transactions} currency={userProfile.currency} />
              <TransactionForm 
                categories={categories} 
                onAddTransaction={addTransaction}
                onAddCategory={addCategory}
              />
            </div>
            
            <div className="right-panel">
              <TransactionList transactions={transactions} currency={userProfile.currency} />
            </div>
          </>
        )}
        
        {activeTab === 'reports' && (
          <FixedReports 
            transactions={transactions} 
            currency={userProfile.currency}
          />
        )}
        
        {activeTab === 'settings' && (
          <Settings 
            userProfile={userProfile}
            categories={categories}
            onUpdateCurrency={updateCurrency}
            onAddCategory={addCategory}
            token={token}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;