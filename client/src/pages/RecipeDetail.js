import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import IngredientChecklistModal from '../components/IngredientChecklistModal';
import axios from 'axios';

function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const fetchRecipeDetail = async () => {
      try {
        const response = await axios.get(`http://localhost:5003/api/recipes/${id}`);
        setRecipe(response.data);
      } catch (error) {
        console.error('Error fetching recipe details:', error);
        // Mock data for development
        setRecipe({
          id: id,
          title: "Delicious Chicken Curry",
          image: "https://via.placeholder.com/800x500/ff6b6b/ffffff?text=Chicken+Curry",
          readyInMinutes: 45,
          servings: 4,
          summary: "A flavorful and aromatic chicken curry that's perfect for dinner. This recipe combines tender chicken with rich spices and creamy sauce.",
          extendedIngredients: [
            { original: "500g chicken breast, cubed" },
            { original: "2 onions, diced" },
            { original: "3 tomatoes, chopped" },
            { original: "3 tbsp curry powder" },
            { original: "400ml coconut milk" },
            { original: "2 cloves garlic, minced" },
            { original: "1 inch ginger, grated" },
            { original: "Salt to taste" },
            { original: "Fresh cilantro for garnish" }
          ],
          instructions: "1. Heat oil in a large pan over medium heat.\n\n2. Add onions and sauté until golden brown, about 5 minutes.\n\n3. Add garlic and ginger, cook for 1 minute until fragrant.\n\n4. Add chicken pieces and cook until lightly browned on all sides.\n\n5. Stir in curry powder and cook for 2 minutes.\n\n6. Add tomatoes and cook until they break down, about 5 minutes.\n\n7. Pour in coconut milk and bring to a simmer.\n\n8. Cover and cook for 20-25 minutes until chicken is cooked through.\n\n9. Season with salt to taste.\n\n10. Garnish with fresh cilantro and serve hot with rice or naan!"
        });
      }
      setLoading(false);
    };

    fetchRecipeDetail();
  }, [id]);

  const parseIngredient = (ingredientString) => {
    // Simple parser to extract quantity and unit
    const match = ingredientString.match(/^(\d+\.?\d*)\s*(\w+)\s+(.+)$/);
    if (match) {
      return {
        quantity: parseFloat(match[1]),
        unit: match[2],
        name: match[3]
      };
    }
    // If no quantity found, return just the name
    return {
      quantity: 0,
      unit: '',
      name: ingredientString
    };
  };

  const handleSaveRecipe = (recipe, missingIngredients) => {
    // Save recipe to My Recipes
    const savedRecipes = JSON.parse(localStorage.getItem('savedRecipes') || '[]');
    
    // Check if already saved
    if (!savedRecipes.find(r => r.id === recipe.id)) {
      savedRecipes.push({
        id: recipe.id,
        title: recipe.title,
        image: recipe.image,
        readyInMinutes: recipe.readyInMinutes,
        servings: recipe.servings,
        usedIngredientCount: recipe.extendedIngredients.length - missingIngredients.length,
        totalIngredients: recipe.extendedIngredients.length,
        extendedIngredients: recipe.extendedIngredients,
        instructions: recipe.instructions
      });
      localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
    }

    // Add missing ingredients to shopping list
    if (missingIngredients.length > 0) {
      const shoppingList = JSON.parse(localStorage.getItem('shoppingList') || '[]');
      
      missingIngredients.forEach(ingredient => {
        const parsed = parseIngredient(ingredient.original);
        shoppingList.push({
          recipeId: recipe.id,
          recipeTitle: recipe.title,
          name: parsed.name,
          quantity: parsed.quantity,
          unit: parsed.unit,
          original: ingredient.original
        });
      });
      
      localStorage.setItem('shoppingList', JSON.stringify(shoppingList));
    }

    // Show success message
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleAddAllToShoppingList = () => {
    if (!recipe) return;
    
    const shoppingList = JSON.parse(localStorage.getItem('shoppingList') || '[]');
    
    recipe.extendedIngredients.forEach(ingredient => {
      const parsed = parseIngredient(ingredient.original);
      shoppingList.push({
        recipeId: recipe.id,
        recipeTitle: recipe.title,
        name: parsed.name,
        quantity: parsed.quantity,
        unit: parsed.unit,
        original: ingredient.original
      });
    });
    
    localStorage.setItem('shoppingList', JSON.stringify(shoppingList));
    
    // Show success message
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      navigate('/shopping-list');
    }, 1500);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-secondary-light to-primary-light">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin text-6xl mb-4">🐝</div>
            <p className="text-neutral-700 font-medium">Loading recipe...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-secondary-light to-primary-light">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center bg-white rounded-3xl shadow-card p-12">
            <span className="text-8xl">😢</span>
            <p className="text-xl text-neutral-800 font-bold mt-4">Recipe not found</p>
            <button
              onClick={() => navigate('/')}
              className="mt-6 bg-gradient-to-r from-accent-coral to-accent-orange hover:shadow-lg text-white px-6 py-3 rounded-xl transition font-bold"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-secondary-light to-primary-light">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <button
            onClick={() => navigate('/')}
            className="mb-6 flex items-center gap-2 text-neutral-700 hover:text-accent-coral transition font-semibold"
          >
            ← Back to Search
          </button>

          {/* Recipe Header */}
          <div className="bg-gradient-to-br from-accent-coral to-accent-orange rounded-3xl p-8 shadow-card mb-8 text-white">
            <h1 className="text-4xl font-bold mb-4">{recipe.title}</h1>
            <div className="flex gap-6 font-medium">
              <span>⏱️ {recipe.readyInMinutes} mins</span>
              <span>🍽️ {recipe.servings} servings</span>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Ingredients */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl p-6 shadow-card border-2 border-primary-light sticky top-24">
                <h2 className="text-2xl font-bold text-accent-coral mb-4 flex items-center gap-2">
                  🥕 Ingredients
                </h2>
                <ul className="space-y-3">
                  {recipe.extendedIngredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start gap-2 text-neutral-800">
                      <span className="text-accent-orange mt-1 font-bold">•</span>
                      <span className="font-medium">{ingredient.original}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Instructions */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl p-6 shadow-card border-2 border-primary-light">
                <h2 className="text-2xl font-bold text-accent-orange mb-4 flex items-center gap-2">
                  👨‍🍳 Instructions
                </h2>
                <div className="prose prose-neutral max-w-none">
                  <div className="space-y-4 text-neutral-800 whitespace-pre-line leading-relaxed">
                    {recipe.instructions}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex gap-4">
                <button 
                  onClick={() => setShowModal(true)}
                  className="flex-1 bg-gradient-to-r from-accent-coral to-accent-orange hover:shadow-lg text-white py-3 rounded-2xl font-bold transition"
                >
                  ❤️ Save Recipe
                </button>
                <button 
                  onClick={handleAddAllToShoppingList}
                  className="flex-1 bg-accent-peach hover:bg-accent-orange text-neutral-900 py-3 rounded-2xl font-bold transition shadow-soft"
                >
                  📋 Add All to Shopping List
                </button>
              </div>

              {/* Success Message */}
              {saveSuccess && (
                <div className="mt-4 p-4 bg-green-500 text-white rounded-xl font-bold text-center animate-bounce">
                  ✓ Recipe saved successfully!
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Ingredient Checklist Modal */}
      {showModal && recipe && (
        <IngredientChecklistModal
          recipe={recipe}
          onClose={() => setShowModal(false)}
          onSave={handleSaveRecipe}
        />
      )}
    </div>
  );
}

export default RecipeDetail;
