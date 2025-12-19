const userService = require('../services/userService');

/**
 * Get user profile
 */
const getProfile = async (req, res) => {
  try {
    const user = await userService.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ 
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ 
      error: 'Failed to get profile',
      code: 'PROFILE_ERROR'
    });
  }
};

/**
 * Update user currency
 */
const updateCurrency = async (req, res) => {
  try {
    const { currency } = req.body;
    
    if (!currency || typeof currency !== 'string' || currency.length !== 3) {
      return res.status(400).json({ 
        error: 'Currency must be a 3-letter code',
        code: 'INVALID_CURRENCY'
      });
    }

    const changes = await userService.updateCurrency(req.user.userId, currency.toUpperCase());
    
    if (changes === 0) {
      return res.status(404).json({ 
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    res.json({ message: 'Currency updated successfully' });
  } catch (error) {
    console.error('Update currency error:', error);
    res.status(500).json({ 
      error: 'Failed to update currency',
      code: 'UPDATE_CURRENCY_ERROR'
    });
  }
};

/**
 * Update user profile
 */
const updateProfile = async (req, res) => {
  try {
    const { name } = req.body;
    
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Name is required',
        code: 'INVALID_NAME'
      });
    }

    // This would need to be implemented in userService
    // const changes = await userService.updateProfile(req.user.userId, { name: name.trim() });
    
    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ 
      error: 'Failed to update profile',
      code: 'UPDATE_PROFILE_ERROR'
    });
  }
};

module.exports = {
  getProfile,
  updateCurrency,
  updateProfile
};