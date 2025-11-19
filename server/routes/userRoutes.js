const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get user profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .populate('savedRecipes')
      .select('-password');
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Update user's pantry ingredients
router.put('/:id/pantry', async (req, res) => {
  try {
    const { ingredients } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { pantryIngredients: ingredients },
      { new: true }
    ).select('-password');
    
    res.json(user);
  } catch (error) {
    console.error('Error updating pantry:', error);
    res.status(500).json({ error: 'Failed to update pantry' });
  }
});

// Add recipe to saved recipes
router.post('/:id/saved-recipes', async (req, res) => {
  try {
    const { recipeId } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { savedRecipes: recipeId } },
      { new: true }
    ).populate('savedRecipes').select('-password');
    
    res.json(user);
  } catch (error) {
    console.error('Error adding saved recipe:', error);
    res.status(500).json({ error: 'Failed to add saved recipe' });
  }
});

// Remove recipe from saved recipes
router.delete('/:id/saved-recipes/:recipeId', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $pull: { savedRecipes: req.params.recipeId } },
      { new: true }
    ).populate('savedRecipes').select('-password');
    
    res.json(user);
  } catch (error) {
    console.error('Error removing saved recipe:', error);
    res.status(500).json({ error: 'Failed to remove saved recipe' });
  }
});

module.exports = router;
