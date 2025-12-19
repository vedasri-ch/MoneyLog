import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Settings = ({ userProfile, categories, onUpdateCurrency, onAddCategory, token }) => {
  const [currencies, setCurrencies] = useState([]);
  const [selectedCurrency, setSelectedCurrency] = useState(userProfile.currency);
  const [newCategory, setNewCategory] = useState({
    name: '',
    type: 'expense',
    color: '#6366f1'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCurrencies();
  }, []);

  const fetchCurrencies = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/transactions/currencies');
      setCurrencies(response.data);
    } catch (error) {
      console.error('Failed to fetch currencies:', error);
    }
  };

  const handleCurrencyUpdate = async () => {
    if (selectedCurrency === userProfile.currency) return;
    
    setLoading(true);
    try {
      await onUpdateCurrency(selectedCurrency);
      alert('Currency updated successfully!');
    } catch (error) {
      alert('Failed to update currency');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    
    if (!newCategory.name.trim()) {
      alert('Category name is required');
      return;
    }

    setLoading(true);
    try {
      await onAddCategory(newCategory);
      setNewCategory({ name: '', type: 'expense', color: '#6366f1' });
      alert('Category added successfully!');
    } catch (error) {
      alert('Failed to add category');
    } finally {
      setLoading(false);
    }
  };

  const generateSampleData = async () => {
    // eslint-disable-next-line no-restricted-globals
    if (!confirm('This will add sample transactions to your account. Continue?')) {
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/sample-data/generate', {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert(`${response.data.message}! Refresh the page to see the data in reports.`);
    } catch (error) {
      alert('Failed to generate sample data');
    } finally {
      setLoading(false);
    }
  };

  const getCurrencySymbol = (currencyCode) => {
    const currency = currencies.find(c => c.code === currencyCode);
    return currency ? currency.symbol : currencyCode;
  };

  const userCategories = categories.filter(cat => !cat.is_default);
  const defaultCategories = categories.filter(cat => cat.is_default);

  return (
    <div className="settings">
      <div className="settings-section">
        <h3>Currency Settings</h3>
        <div className="currency-settings">
          <div className="form-group">
            <label>Current Currency: {getCurrencySymbol(userProfile.currency)} {userProfile.currency}</label>
            <select 
              value={selectedCurrency} 
              onChange={(e) => setSelectedCurrency(e.target.value)}
              disabled={loading}
            >
              {currencies.map(currency => (
                <option key={currency.code} value={currency.code}>
                  {currency.symbol} {currency.name} ({currency.code})
                </option>
              ))}
            </select>
            <button 
              onClick={handleCurrencyUpdate}
              disabled={loading || selectedCurrency === userProfile.currency}
              className="update-btn"
            >
              {loading ? 'Updating...' : 'Update Currency'}
            </button>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h3>Sample Data</h3>
        <div className="sample-data-section">
          <p>Generate sample transactions to test the reports feature. This will add income and expense data for the last 3 months.</p>
          <button 
            onClick={generateSampleData}
            disabled={loading}
            className="sample-data-btn"
          >
            {loading ? 'Generating...' : 'Generate Sample Data'}
          </button>
        </div>
      </div>

      <div className="settings-section">
        <h3>Add Custom Category</h3>
        <form onSubmit={handleAddCategory} className="category-form">
          <div className="form-group">
            <label>Category Name:</label>
            <input
              type="text"
              value={newCategory.name}
              onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
              placeholder="Enter category name"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Type:</label>
            <select
              value={newCategory.type}
              onChange={(e) => setNewCategory({...newCategory, type: e.target.value})}
              disabled={loading}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div className="form-group">
            <label>Color:</label>
            <div className="color-input-group">
              <input
                type="color"
                value={newCategory.color}
                onChange={(e) => setNewCategory({...newCategory, color: e.target.value})}
                disabled={loading}
              />
              <input
                type="text"
                value={newCategory.color}
                onChange={(e) => setNewCategory({...newCategory, color: e.target.value})}
                placeholder="#6366f1"
                disabled={loading}
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="add-category-btn">
            {loading ? 'Adding...' : 'Add Category'}
          </button>
        </form>
      </div>

      <div className="settings-section">
        <h3>Your Custom Categories</h3>
        {userCategories.length === 0 ? (
          <p className="no-categories">No custom categories yet. Add one above!</p>
        ) : (
          <div className="categories-list">
            {userCategories.map(category => (
              <div key={category.id} className="category-item">
                <div 
                  className="category-color" 
                  style={{ backgroundColor: category.color }}
                ></div>
                <span className="category-name">{category.name}</span>
                <span className="category-type">{category.type}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="settings-section">
        <h3>Default Categories</h3>
        <div className="categories-grid">
          {defaultCategories.map(category => (
            <div key={category.id} className="category-item">
              <div 
                className="category-color" 
                style={{ backgroundColor: category.color }}
              ></div>
              <span className="category-name">{category.name}</span>
              <span className="category-type">{category.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Settings;