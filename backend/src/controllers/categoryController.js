const categoryService = require('../services/categoryService');

/**
 * Get categories for user (default + custom)
 */
const getCategories = async (req, res) => {
  try {
    const categories = await categoryService.getByUserId(req.user.userId);
    res.json(categories);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch categories',
      code: 'FETCH_CATEGORIES_ERROR'
    });
  }
};

/**
 * Create custom category
 */
const createCategory = async (req, res) => {
  try {
    const categoryData = {
      ...req.body,
      user_id: req.user.userId
    };
    
    const categoryId = await categoryService.create(categoryData);
    
    res.status(201).json({ 
      id: categoryId, 
      message: 'Category created successfully' 
    });
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({ 
      error: 'Failed to create category',
      code: 'CREATE_CATEGORY_ERROR'
    });
  }
};

/**
 * Get all supported currencies
 */
const getCurrencies = async (req, res) => {
  try {
    const currencies = await categoryService.getCurrencies();
    res.json(currencies);
  } catch (error) {
    console.error('Get currencies error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch currencies',
      code: 'FETCH_CURRENCIES_ERROR'
    });
  }
};

/**
 * Delete custom category
 */
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    
    const changes = await categoryService.delete(id, req.user.userId);
    
    if (changes === 0) {
      return res.status(404).json({ 
        error: 'Category not found or not authorized',
        code: 'CATEGORY_NOT_FOUND'
      });
    }
    
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({ 
      error: 'Failed to delete category',
      code: 'DELETE_CATEGORY_ERROR'
    });
  }
};

module.exports = {
  getCategories,
  createCategory,
  getCurrencies,
  deleteCategory
};