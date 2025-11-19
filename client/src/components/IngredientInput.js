import React, { useState } from 'react';

function IngredientInput({ onSearch }) {
  const [ingredients, setIngredients] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddIngredient = () => {
    if (inputValue.trim() && !ingredients.includes(inputValue.trim().toLowerCase())) {
      const newIngredients = [...ingredients, inputValue.trim().toLowerCase()];
      setIngredients(newIngredients);
      setInputValue('');
    }
  };

  const handleRemoveIngredient = (ingredient) => {
    setIngredients(ingredients.filter(i => i !== ingredient));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddIngredient();
    }
  };

  const handleSearch = () => {
    if (ingredients.length > 0) {
      onSearch(ingredients);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-white rounded-3xl p-8 shadow-card border border-primary-light">
        {/* Input Section */}
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type an ingredient... (e.g., chicken, tomato, rice)"
            className="flex-1 bg-neutral-50 text-neutral-900 px-5 py-3 rounded-xl border-2 border-neutral-200 focus:border-accent-coral focus:outline-none focus:ring-2 focus:ring-accent-coral/20 transition placeholder:text-neutral-400"
          />
          <button
            onClick={handleAddIngredient}
            className="bg-accent-peach hover:bg-accent-orange text-neutral-900 px-6 py-3 rounded-xl font-semibold transition shadow-soft"
          >
            Add 🥕
          </button>
        </div>

        {/* Ingredients Tags */}
        {ingredients.length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-neutral-600 font-medium mb-3">Your ingredients:</p>
            <div className="flex flex-wrap gap-2">
              {ingredients.map((ingredient, index) => (
                <span
                  key={index}
                  className="bg-primary-light text-neutral-800 px-4 py-2 rounded-full flex items-center gap-2 border-2 border-primary shadow-sm font-medium"
                >
                  {ingredient}
                  <button
                    onClick={() => handleRemoveIngredient(ingredient)}
                    className="hover:text-accent-coral transition font-bold"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Search Button */}
        <button
          onClick={handleSearch}
          disabled={ingredients.length === 0}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition ${
            ingredients.length === 0
              ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-accent-coral to-accent-orange hover:shadow-lg hover:shadow-accent-coral/30 text-white transform hover:scale-[1.02]'
          }`}
        >
          {ingredients.length === 0 ? 'Add ingredients to start 🍳' : `Find Recipes! 🔍✨`}
        </button>
      </div>

      {/* Fun Tips */}
      <div className="mt-6 text-center">
        <p className="text-neutral-600 text-sm font-medium">
          💡 Tip: Add 2-3 ingredients for the best results!
        </p>
      </div>
    </div>
  );
}

export default IngredientInput;
