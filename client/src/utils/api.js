import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5003/api';

// Get or generate user ID
export const getUserId = () => {
  let userId = localStorage.getItem('bitebuzz_userId');
  if (!userId) {
    userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('bitebuzz_userId', userId);
  }
  return userId;
};

// Saved Recipes API
export const getSavedRecipes = async () => {
  try {
    const userId = getUserId();
    const response = await axios.get(`${API_BASE_URL}/users/${userId}/saved-recipes`);
    return response.data;
  } catch (error) {
    console.error('Error fetching saved recipes:', error);
    // Fallback to localStorage if server is unavailable
    const saved = localStorage.getItem('savedRecipes');
    return saved ? JSON.parse(saved) : [];
  }
};

export const saveRecipe = async (recipe) => {
  try {
    const userId = getUserId();
    const response = await axios.post(`${API_BASE_URL}/users/${userId}/saved-recipes`, { recipe });
    return response.data;
  } catch (error) {
    console.error('Error saving recipe:', error);
    // Fallback to localStorage
    const saved = JSON.parse(localStorage.getItem('savedRecipes') || '[]');
    if (!saved.find(r => r.id === recipe.id)) {
      saved.push(recipe);
      localStorage.setItem('savedRecipes', JSON.stringify(saved));
    }
    return { success: true, savedRecipes: saved };
  }
};

export const removeRecipe = async (recipeId) => {
  try {
    const userId = getUserId();
    const response = await axios.delete(`${API_BASE_URL}/users/${userId}/saved-recipes/${recipeId}`);
    return response.data;
  } catch (error) {
    console.error('Error removing recipe:', error);
    // Fallback to localStorage
    const saved = JSON.parse(localStorage.getItem('savedRecipes') || '[]');
    const updated = saved.filter(r => r.id !== recipeId);
    localStorage.setItem('savedRecipes', JSON.stringify(updated));
    return { success: true, savedRecipes: updated };
  }
};

// Shopping List API
export const getShoppingList = async () => {
  try {
    const userId = getUserId();
    const response = await axios.get(`${API_BASE_URL}/users/${userId}/shopping-list`);
    return response.data;
  } catch (error) {
    console.error('Error fetching shopping list:', error);
    // Fallback to localStorage
    const list = localStorage.getItem('shoppingList');
    return list ? JSON.parse(list) : [];
  }
};

export const addToShoppingList = async (items) => {
  try {
    const userId = getUserId();
    const response = await axios.post(`${API_BASE_URL}/users/${userId}/shopping-list`, { items });
    return response.data;
  } catch (error) {
    console.error('Error adding to shopping list:', error);
    // Fallback to localStorage
    const list = JSON.parse(localStorage.getItem('shoppingList') || '[]');
    list.push(...items);
    localStorage.setItem('shoppingList', JSON.stringify(list));
    return { success: true, shoppingList: list };
  }
};

export const removeFromShoppingList = async (ingredientName) => {
  try {
    const userId = getUserId();
    const response = await axios.delete(
      `${API_BASE_URL}/users/${userId}/shopping-list/${encodeURIComponent(ingredientName)}`
    );
    return response.data;
  } catch (error) {
    console.error('Error removing from shopping list:', error);
    // Fallback to localStorage
    const list = JSON.parse(localStorage.getItem('shoppingList') || '[]');
    const updated = list.filter(item => item.name.toLowerCase() !== ingredientName.toLowerCase());
    localStorage.setItem('shoppingList', JSON.stringify(updated));
    return { success: true, shoppingList: updated };
  }
};

export const clearShoppingList = async () => {
  try {
    const userId = getUserId();
    const response = await axios.delete(`${API_BASE_URL}/users/${userId}/shopping-list`);
    return response.data;
  } catch (error) {
    console.error('Error clearing shopping list:', error);
    // Fallback to localStorage
    localStorage.setItem('shoppingList', JSON.stringify([]));
    return { success: true, shoppingList: [] };
  }
};
