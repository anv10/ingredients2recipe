import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RecipeCard from '../components/RecipeCard';
import { useNavigate } from 'react-router-dom';
import { getSavedRecipes, removeRecipe } from '../utils/api';

function MyRecipes() {
  const navigate = useNavigate();
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSavedRecipes();
  }, []);

  const loadSavedRecipes = async () => {
    setLoading(true);
    const recipes = await getSavedRecipes();
    setSavedRecipes(recipes);
    setLoading(false);
  };

  const handleRemoveRecipe = async (recipeId) => {
    if (window.confirm('Remove this recipe from your collection?')) {
      const result = await removeRecipe(recipeId);
      if (result.success) {
        setSavedRecipes(result.savedRecipes);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-secondary-light to-primary-light">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">
              <span className="text-accent-coral">My</span>{' '}
              <span className="text-accent-orange">Recipes</span>
            </h1>
            <p className="text-neutral-700">Your saved recipes collection</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin text-6xl mb-4">🐝</div>
              <p className="text-neutral-700 font-medium">Loading your recipes...</p>
            </div>
          ) : savedRecipes.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-card p-12 text-center border-2 border-primary-light">
              <span className="text-8xl">📚</span>
              <h2 className="text-2xl font-bold text-neutral-800 mt-4 mb-2">No saved recipes yet</h2>
              <p className="text-neutral-600 mb-6">Start exploring and save your favorite recipes!</p>
              <button
                onClick={() => navigate('/')}
                className="bg-gradient-to-r from-accent-coral to-accent-orange hover:shadow-lg text-white px-8 py-3 rounded-xl font-bold transition"
              >
                Find Recipes
              </button>
            </div>
          ) : (
            <>
              <div className="mb-4 text-neutral-700 font-medium">
                {savedRecipes.length} {savedRecipes.length === 1 ? 'recipe' : 'recipes'} saved
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedRecipes.map((recipe) => (
                  <div key={recipe.id} className="relative">
                    <RecipeCard recipe={recipe} />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveRecipe(recipe.id);
                      }}
                      className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white w-8 h-8 rounded-full font-bold transition shadow-lg"
                      title="Remove recipe"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default MyRecipes;
