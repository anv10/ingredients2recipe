import React, { useState, useEffect } from 'react';

function IngredientChecklistModal({ recipe, onClose, onSave }) {
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // Initialize all ingredients as unchecked (user doesn't have them)
    const initialState = {};
    recipe.extendedIngredients.forEach((ingredient, index) => {
      initialState[index] = false;
    });
    setCheckedIngredients(initialState);
  }, [recipe]);

  const handleToggle = (index) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleSave = () => {
    setSaving(true);
    
    // Get ingredients user doesn't have (unchecked ones)
    const missingIngredients = recipe.extendedIngredients.filter((_, index) => 
      !checkedIngredients[index]
    );

    onSave(recipe, missingIngredients);
    
    setTimeout(() => {
      setSaving(false);
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-accent-coral to-accent-orange p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">Which ingredients do you have?</h2>
          <p className="text-white/90">Check the ingredients you already have. Unchecked items will be added to your shopping list.</p>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-3">
            {recipe.extendedIngredients.map((ingredient, index) => (
              <label
                key={index}
                className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition ${
                  checkedIngredients[index]
                    ? 'bg-green-50 border-green-300'
                    : 'bg-red-50 border-red-200 hover:border-red-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checkedIngredients[index] || false}
                  onChange={() => handleToggle(index)}
                  className="mt-1 w-5 h-5 text-accent-coral rounded focus:ring-accent-coral cursor-pointer"
                />
                <div className="flex-1">
                  <p className="font-semibold text-neutral-800">{ingredient.original}</p>
                  <p className="text-sm text-neutral-600">
                    {checkedIngredients[index] ? '✓ You have this' : '○ Need to buy'}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t p-6 bg-neutral-50">
          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-neutral-300 text-neutral-700 rounded-xl font-bold hover:bg-neutral-100 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-accent-coral to-accent-orange text-white rounded-xl font-bold hover:shadow-lg transition disabled:opacity-50"
            >
              {saving ? 'Saving...' : '💾 Save Recipe'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IngredientChecklistModal;
