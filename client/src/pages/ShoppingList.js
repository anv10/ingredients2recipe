import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import { getShoppingList, removeFromShoppingList, clearShoppingList } from '../utils/api';

function ShoppingList() {
  const navigate = useNavigate();
  const [shoppingList, setShoppingList] = useState([]);
  const [showRecipeModal, setShowRecipeModal] = useState(false);
  const [selectedIngredient, setSelectedIngredient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadShoppingList();
  }, []);

  const loadShoppingList = async () => {
    setLoading(true);
    const list = await getShoppingList();
    setShoppingList(list);
    setLoading(false);
  };

  const aggregateIngredients = (list) => {
    const aggregated = {};

    list.forEach(item => {
      const key = item.name.toLowerCase().trim();
      if (!aggregated[key]) {
        aggregated[key] = {
          name: item.name,
          totalQuantity: 0,
          unit: item.unit || '',
          recipes: []
        };
      }
      
      aggregated[key].recipes.push({
        recipeId: item.recipeId,
        recipeTitle: item.recipeTitle,
        quantity: item.quantity || 0,
        unit: item.unit || '',
        original: item.original
      });

      // Sum quantities if they have the same unit
      if (item.quantity && item.unit && (aggregated[key].unit === item.unit || !aggregated[key].unit)) {
        aggregated[key].totalQuantity += item.quantity;
        if (!aggregated[key].unit) {
          aggregated[key].unit = item.unit;
        }
      }
    });

    return Object.values(aggregated);
  };

  const aggregatedList = aggregateIngredients(shoppingList);

  const handleRemoveIngredient = async (ingredientName) => {
    const result = await removeFromShoppingList(ingredientName);
    if (result.success) {
      setShoppingList(result.shoppingList);
    }
  };

  const handleClearList = async () => {
    if (window.confirm('Are you sure you want to clear the entire shopping list?')) {
      const result = await clearShoppingList();
      if (result.success) {
        setShoppingList(result.shoppingList);
      }
    }
  };

  const showRecipeDetails = (ingredient) => {
    setSelectedIngredient(ingredient);
    setShowRecipeModal(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-secondary-light to-primary-light">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">
              <span className="text-accent-coral">Shopping</span>{' '}
              <span className="text-accent-orange">List</span>
            </h1>
            <p className="text-neutral-700">Your ingredients organized and ready to shop!</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin text-6xl mb-4">🐝</div>
              <p className="text-neutral-700 font-medium">Loading your shopping list...</p>
            </div>
          ) : aggregatedList.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-card p-12 text-center border-2 border-primary-light">
              <span className="text-8xl">🛒</span>
              <h2 className="text-2xl font-bold text-neutral-800 mt-4 mb-2">Your shopping list is empty</h2>
              <p className="text-neutral-600 mb-6">Save recipes and mark ingredients you need to build your list!</p>
              <button
                onClick={() => navigate('/')}
                className="bg-gradient-to-r from-accent-coral to-accent-orange hover:shadow-lg text-white px-8 py-3 rounded-xl font-bold transition"
              >
                Find Recipes
              </button>
            </div>
          ) : (
            <>
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-2xl p-4 shadow-soft border-2 border-primary-light text-center">
                  <div className="text-3xl font-bold text-accent-coral">{aggregatedList.length}</div>
                  <div className="text-sm text-neutral-600 font-medium">Unique Ingredients</div>
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-soft border-2 border-primary-light text-center">
                  <div className="text-3xl font-bold text-accent-orange">
                    {new Set(shoppingList.map(item => item.recipeId)).size}
                  </div>
                  <div className="text-sm text-neutral-600 font-medium">Recipes</div>
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-soft border-2 border-primary-light text-center">
                  <div className="text-3xl font-bold text-accent-peach">{shoppingList.length}</div>
                  <div className="text-sm text-neutral-600 font-medium">Total Items</div>
                </div>
              </div>

              {/* Clear Button */}
              <div className="mb-4 flex justify-end">
                <button
                  onClick={handleClearList}
                  className="text-red-600 hover:text-red-700 font-semibold text-sm transition"
                >
                  🗑️ Clear All
                </button>
              </div>

              {/* Shopping List */}
              <div className="bg-white rounded-3xl shadow-card border-2 border-primary-light overflow-hidden">
                <div className="divide-y divide-neutral-200">
                  {aggregatedList.map((ingredient, index) => (
                    <div key={index} className="p-6 hover:bg-neutral-50 transition">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-neutral-800 mb-2">
                            {ingredient.name}
                          </h3>
                          {ingredient.totalQuantity > 0 && (
                            <p className="text-2xl font-semibold text-accent-coral mb-2">
                              {ingredient.totalQuantity} {ingredient.unit}
                            </p>
                          )}
                          <div className="flex flex-wrap gap-2 mb-2">
                            {ingredient.recipes.map((recipe, idx) => (
                              <span
                                key={idx}
                                className="inline-block bg-accent-peach px-3 py-1 rounded-full text-sm font-medium text-neutral-800"
                              >
                                {recipe.recipeTitle}
                              </span>
                            ))}
                          </div>
                          <button
                            onClick={() => showRecipeDetails(ingredient)}
                            className="text-accent-coral hover:text-accent-orange text-sm font-semibold transition"
                          >
                            📋 View recipe breakdown →
                          </button>
                        </div>
                        <button
                          onClick={() => handleRemoveIngredient(ingredient.name)}
                          className="text-red-500 hover:text-red-600 transition font-bold text-2xl"
                          title="Remove ingredient"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Print Button */}
              <div className="mt-6 text-center">
                <button
                  onClick={() => window.print()}
                  className="bg-accent-peach hover:bg-accent-orange text-neutral-900 px-8 py-3 rounded-xl font-bold transition shadow-soft"
                >
                  🖨️ Print Shopping List
                </button>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />

      {/* Recipe Breakdown Modal */}
      {showRecipeModal && selectedIngredient && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col">
            <div className="bg-gradient-to-r from-accent-coral to-accent-orange p-6 text-white">
              <h2 className="text-2xl font-bold">{selectedIngredient.name}</h2>
              <p className="text-white/90">Quantity breakdown by recipe</p>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                {selectedIngredient.recipes.map((recipe, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gradient-to-r from-accent-peach to-secondary-light rounded-xl border-2 border-primary-light"
                  >
                    <h3 className="font-bold text-neutral-800 mb-2">{recipe.recipeTitle}</h3>
                    <p className="text-neutral-700 font-medium">{recipe.original}</p>
                    {recipe.quantity > 0 && (
                      <p className="text-accent-coral font-bold mt-2">
                        {recipe.quantity} {recipe.unit}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              
              {selectedIngredient.totalQuantity > 0 && (
                <div className="mt-6 p-4 bg-accent-coral text-white rounded-xl font-bold text-center text-xl">
                  Total: {selectedIngredient.totalQuantity} {selectedIngredient.unit}
                </div>
              )}
            </div>
            
            <div className="border-t p-6 bg-neutral-50">
              <button
                onClick={() => setShowRecipeModal(false)}
                className="w-full px-6 py-3 bg-gradient-to-r from-accent-coral to-accent-orange text-white rounded-xl font-bold hover:shadow-lg transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShoppingList;
