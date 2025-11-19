import React from 'react';
import { useNavigate } from 'react-router-dom';

function RecipeCard({ recipe }) {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/recipe/${recipe.id}`)}
      className="bg-white rounded-2xl overflow-hidden border-2 border-primary-light hover:border-accent-coral transition-all cursor-pointer transform hover:scale-105 hover:shadow-card"
    >
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-neutral-900 line-clamp-2 flex-1">
            {recipe.title}
          </h3>
          <div className="bg-accent-peach text-neutral-900 px-3 py-1 rounded-full text-sm font-bold ml-2 whitespace-nowrap shadow-sm">
            {recipe.usedIngredientCount} / {recipe.totalIngredients} 🥘
          </div>
        </div>

        <div className="space-y-2 mb-4">
          {recipe.usedIngredients && recipe.usedIngredients.length > 0 && (
            <div>
              <p className="text-xs text-neutral-600 font-bold mb-2">✓ You have:</p>
              <div className="flex flex-wrap gap-1.5">
                {recipe.usedIngredients.slice(0, 3).map((ing, idx) => (
                  <span key={idx} className="text-xs bg-primary-light text-neutral-800 px-3 py-1.5 rounded-full font-medium">
                    {ing.name}
                  </span>
                ))}
                {recipe.usedIngredients.length > 3 && (
                  <span className="text-xs text-neutral-500 font-medium">+{recipe.usedIngredients.length - 3} more</span>
                )}
              </div>
            </div>
          )}

          {recipe.missedIngredients && recipe.missedIngredients.length > 0 && (
            <div>
              <p className="text-xs text-neutral-600 font-bold mb-2">+ Need:</p>
              <div className="flex flex-wrap gap-1.5">
                {recipe.missedIngredients.slice(0, 2).map((ing, idx) => (
                  <span key={idx} className="text-xs bg-accent-coral/20 text-accent-coral px-3 py-1.5 rounded-full font-medium">
                    {ing.name}
                  </span>
                ))}
                {recipe.missedIngredients.length > 2 && (
                  <span className="text-xs text-neutral-500 font-medium">+{recipe.missedIngredients.length - 2} more</span>
                )}
              </div>
            </div>
          )}
        </div>

        <button className="w-full bg-gradient-to-r from-accent-coral to-accent-orange hover:shadow-lg hover:shadow-accent-coral/30 text-white py-2.5 rounded-xl transition font-bold text-sm">
          View Recipe →
        </button>
      </div>
    </div>
  );
}

export default RecipeCard;
