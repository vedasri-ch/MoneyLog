import React, { useState } from 'react';

const TransactionForm = ({ categories, onAddTransaction, onAddCategory }) => {
  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategory, setNewCategory] = useState({
    name: '',
    type: 'expense',
    color: '#6366f1'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.amount || !formData.category) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      await onAddTransaction({
        ...formData,
        amount: parseFloat(formData.amount)
      });
      
      // Reset form
      setFormData({
        type: 'expense',
        amount: '',
        category: '',
        description: '',
        date: new Date().toISOString().split('T')[0]
      });
    } catch (error) {
      alert('Failed to add transaction');
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    
    if (!newCategory.name.trim()) {
      alert('Category name is required');
      return;
    }

    try {
      await onAddCategory({
        ...newCategory,
        type: formData.type // Use the current transaction type
      });
      
      // Reset category form and hide it
      setNewCategory({ name: '', type: 'expense', color: '#6366f1' });
      setShowAddCategory(false);
      
      // Set the new category as selected
      setFormData({ ...formData, category: newCategory.name });
    } catch (error) {
      alert('Failed to add category');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCategoryChange = (e) => {
    setNewCategory({
      ...newCategory,
      [e.target.name]: e.target.value
    });
  };

  const filteredCategories = categories.filter(cat => cat.type === formData.type);

  return (
    <div className="transaction-form">
      <h3>Add Transaction</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Type:</label>
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div className="form-group">
          <label>Amount:</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            step="0.01"
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label>Category:</label>
          <div className="category-input-group">
            <select name="category" value={formData.category} onChange={handleChange} required>
              <option value="">Select category</option>
              {filteredCategories.map(cat => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
            <button 
              type="button" 
              className="add-category-toggle"
              onClick={() => setShowAddCategory(!showAddCategory)}
            >
              +
            </button>
          </div>
        </div>

        {showAddCategory && (
          <div className="add-category-form">
            <h4>Add New {formData.type === 'income' ? 'Income' : 'Expense'} Category</h4>
            <div className="form-group">
              <input
                type="text"
                name="name"
                value={newCategory.name}
                onChange={handleCategoryChange}
                placeholder="Category name"
                required
              />
            </div>
            <div className="form-group">
              <label>Color:</label>
              <input
                type="color"
                name="color"
                value={newCategory.color}
                onChange={handleCategoryChange}
              />
            </div>
            <div className="category-form-buttons">
              <button type="button" onClick={handleAddCategory} className="add-btn">
                Add Category
              </button>
              <button type="button" onClick={() => setShowAddCategory(false)} className="cancel-btn">
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="form-group">
          <label>Description:</label>
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Optional description"
          />
        </div>

        <div className="form-group">
          <label>Date:</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="submit-btn">Add Transaction</button>
      </form>
    </div>
  );
};

export default TransactionForm;