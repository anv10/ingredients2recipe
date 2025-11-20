const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get or create user by userId
router.get('/:userId', async (req, res) => {
  try {
    let user = await User.findOne({ userId: req.params.userId });
    
    if (!user) {
      // Create new user if doesn't exist
      user = new User({
        userId: req.params.userId,
        savedRecipes: [],
        shoppingList: [],
        pantryIngredients: []
      });
      await user.save();
    }
    
    res.json(user);
  } catch (error) {
    console.error('Error fetching/creating user:', error);
    res.status(500).json({ error: 'Failed to fetch user data' });
  }
});

// Get saved recipes
router.get('/:userId/saved-recipes', async (req, res) => {
  try {
    const user = await User.findOne({ userId: req.params.userId });
    
    if (!user) {
      return res.json([]);
    }
    
    res.json(user.savedRecipes);
  } catch (error) {
    console.error('Error fetching saved recipes:', error);
    res.status(500).json({ error: 'Failed to fetch saved recipes' });
  }
});

// Save a recipe
router.post('/:userId/saved-recipes', async (req, res) => {
  try {
    const { recipe } = req.body;
    
    let user = await User.findOne({ userId: req.params.userId });
    
    if (!user) {
      user = new User({
        userId: req.params.userId,
        savedRecipes: [],
        shoppingList: []
      });
    }
    
    // Check if recipe already exists
    const existingIndex = user.savedRecipes.findIndex(r => r.id === recipe.id);
    if (existingIndex === -1) {
      user.savedRecipes.push({
        ...recipe,
        savedAt: new Date()
      });
      await user.save();
    }
    
    res.json({ success: true, savedRecipes: user.savedRecipes });
  } catch (error) {
    console.error('Error saving recipe:', error);
    res.status(500).json({ error: 'Failed to save recipe' });
  }
});

// Remove a saved recipe
router.delete('/:userId/saved-recipes/:recipeId', async (req, res) => {
  try {
    const user = await User.findOne({ userId: req.params.userId });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    user.savedRecipes = user.savedRecipes.filter(r => r.id !== req.params.recipeId);
    await user.save();
    
    res.json({ success: true, savedRecipes: user.savedRecipes });
  } catch (error) {
    console.error('Error removing saved recipe:', error);
    res.status(500).json({ error: 'Failed to remove saved recipe' });
  }
});

// Get shopping list
router.get('/:userId/shopping-list', async (req, res) => {
  try {
    const user = await User.findOne({ userId: req.params.userId });
    
    if (!user) {
      return res.json([]);
    }
    
    res.json(user.shoppingList);
  } catch (error) {
    console.error('Error fetching shopping list:', error);
    res.status(500).json({ error: 'Failed to fetch shopping list' });
  }
});

// Add items to shopping list
router.post('/:userId/shopping-list', async (req, res) => {
  try {
    const { items } = req.body;
    
    let user = await User.findOne({ userId: req.params.userId });
    
    if (!user) {
      user = new User({
        userId: req.params.userId,
        savedRecipes: [],
        shoppingList: []
      });
    }
    
    // Add new items
    items.forEach(item => {
      user.shoppingList.push({
        ...item,
        addedAt: new Date()
      });
    });
    
    await user.save();
    
    res.json({ success: true, shoppingList: user.shoppingList });
  } catch (error) {
    console.error('Error adding to shopping list:', error);
    res.status(500).json({ error: 'Failed to add to shopping list' });
  }
});

// Remove ingredient from shopping list
router.delete('/:userId/shopping-list/:ingredientName', async (req, res) => {
  try {
    const user = await User.findOne({ userId: req.params.userId });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const ingredientName = decodeURIComponent(req.params.ingredientName);
    user.shoppingList = user.shoppingList.filter(
      item => item.name.toLowerCase() !== ingredientName.toLowerCase()
    );
    await user.save();
    
    res.json({ success: true, shoppingList: user.shoppingList });
  } catch (error) {
    console.error('Error removing from shopping list:', error);
    res.status(500).json({ error: 'Failed to remove from shopping list' });
  }
});

// Clear shopping list
router.delete('/:userId/shopping-list', async (req, res) => {
  try {
    const user = await User.findOne({ userId: req.params.userId });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    user.shoppingList = [];
    await user.save();
    
    res.json({ success: true, shoppingList: [] });
  } catch (error) {
    console.error('Error clearing shopping list:', error);
    res.status(500).json({ error: 'Failed to clear shopping list' });
  }
});

// Update user's pantry ingredients
router.put('/:userId/pantry', async (req, res) => {
  try {
    const { ingredients } = req.body;
    
    let user = await User.findOne({ userId: req.params.userId });
    
    if (!user) {
      user = new User({
        userId: req.params.userId,
        savedRecipes: [],
        shoppingList: []
      });
    }
    
    user.pantryIngredients = ingredients;
    await user.save();
    
    res.json({ success: true, pantryIngredients: user.pantryIngredients });
  } catch (error) {
    console.error('Error updating pantry:', error);
    res.status(500).json({ error: 'Failed to update pantry' });
  }
});

module.exports = router;
