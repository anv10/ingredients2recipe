import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import IngredientInput from '../components/IngredientInput';
import RecipeCard from '../components/RecipeCard';
import axios from 'axios';

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (ingredients) => {
    setLoading(true);
    setSearched(true);
    try {
      // For now, we'll use mock data. Later connect to backend
      const response = await axios.get(`http://localhost:5003/api/recipes/search`, {
        params: { ingredients: ingredients.join(',') }
      });
      setRecipes(response.data);
    } catch (error) {
      console.error('Error fetching recipes:', error);
      // Mock data for development
      setRecipes([
        {
          id: 1,
          title: "Delicious Chicken Curry",
          image: "https://via.placeholder.com/400x300/ff6b6b/ffffff?text=Chicken+Curry",
          usedIngredientCount: 3,
          totalIngredients: 5,
          usedIngredients: [
            { name: "chicken" },
            { name: "onion" },
            { name: "tomato" }
          ],
          missedIngredients: [
            { name: "curry powder" },
            { name: "coconut milk" }
          ]
        },
        {
          id: 2,
          title: "Simple Pasta Primavera",
          image: "https://via.placeholder.com/400x300/ffd93d/333333?text=Pasta",
          usedIngredientCount: 2,
          totalIngredients: 4,
          usedIngredients: [
            { name: "pasta" },
            { name: "tomato" }
          ],
          missedIngredients: [
            { name: "basil" },
            { name: "parmesan" }
          ]
        }
      ]);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-secondary-light to-primary-light">
      <Navbar />
      
      {/* Hero Section */}
      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center items-center gap-3 mb-4">
              <span className="text-6xl animate-bounce">🍳</span>
              <h1 className="text-5xl md:text-6xl font-bold">
                <span className="text-accent-coral">What's</span>{' '}
                <span className="text-accent-orange">Cooking</span>
                <span className="text-accent-peach">?</span>
              </h1>
              <span className="text-6xl animate-bounce delay-100">👨‍🍳</span>
            </div>
            <p className="text-xl text-neutral-700 font-medium mb-2">
              Got ingredients? We've got recipes! 
            </p>
            <p className="text-neutral-600">
              Just buzz in what you have, and we'll whip up something amazing! ✨
            </p>
            
            {/* Food Doodles */}
            <div className="flex justify-center gap-4 mt-6 text-4xl">
              <span className="hover:scale-125 transition cursor-pointer">🍕</span>
              <span className="hover:scale-125 transition cursor-pointer">🍜</span>
              <span className="hover:scale-125 transition cursor-pointer">🥗</span>
              <span className="hover:scale-125 transition cursor-pointer">🍰</span>
              <span className="hover:scale-125 transition cursor-pointer">🌮</span>
              <span className="hover:scale-125 transition cursor-pointer">🍱</span>
            </div>
          </div>

          {/* Ingredient Input */}
          <IngredientInput onSearch={handleSearch} />

          {/* Loading State */}
          {loading && (
            <div className="text-center mt-12">
              <div className="inline-block">
                <div className="animate-spin text-6xl">🐝</div>
                <p className="text-neutral-700 font-medium mt-4">Buzzing through recipes...</p>
              </div>
            </div>
          )}

          {/* Results Section */}
          {!loading && searched && (
            <div className="mt-12">
              <h2 className="text-3xl font-bold text-center mb-8">
                <span className="text-accent-coral">Recipe</span>{' '}
                <span className="text-accent-orange">Results</span> 🎉
              </h2>

              {recipes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white rounded-3xl shadow-card p-12">
                  <span className="text-8xl">😢</span>
                  <p className="text-xl text-neutral-800 font-bold mt-4">
                    Oops! No recipes found with those ingredients.
                  </p>
                  <p className="text-neutral-600 mt-2">
                    Try adding more ingredients or different combinations!
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Empty State - Before Search */}
          {!loading && !searched && (
            <div className="mt-16 text-center">
              <div className="flex justify-center gap-3 mb-4 text-6xl">
                <span className="animate-pulse">🥘</span>
                <span className="animate-pulse delay-100">🍲</span>
                <span className="animate-pulse delay-200">🥙</span>
              </div>
              <p className="text-neutral-700 text-lg font-medium">
                Ready to cook? Add your ingredients above and let's find the perfect recipe!
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
