// Utility functions for recipe and shopping list management

export const parseIngredient = (ingredientString) => {
  // Enhanced parser to extract quantity, unit, and name
  // Handles formats like: "2 cups rice", "500g chicken", "1 onion", "salt to taste"
  
  const patterns = [
    // Pattern 1: number + unit + name (e.g., "2 cups rice")
    /^(\d+\.?\d*)\s+(\w+)\s+(.+)$/,
    // Pattern 2: number + name (e.g., "2 onions")
    /^(\d+\.?\d*)\s+(.+)$/,
    // Pattern 3: fraction + unit + name (e.g., "1/2 cup flour")
    /^(\d+\/\d+)\s+(\w+)\s+(.+)$/,
  ];

  for (const pattern of patterns) {
    const match = ingredientString.match(pattern);
    if (match) {
      if (match.length === 4) {
        // number + unit + name
        let quantity = parseFloat(match[1]);
        // Handle fractions
        if (match[1].includes('/')) {
          const [num, den] = match[1].split('/').map(Number);
          quantity = num / den;
        }
        return {
          quantity: quantity,
          unit: match[2],
          name: match[3]
        };
      } else if (match.length === 3) {
        // number + name (no unit)
        return {
          quantity: parseFloat(match[1]),
          unit: 'piece(s)',
          name: match[2]
        };
      }
    }
  }
  
  // If no quantity found, return just the name
  return {
    quantity: 0,
    unit: '',
    name: ingredientString
  };
};

export const aggregateIngredientsByName = (shoppingList) => {
  const aggregated = {};

  shoppingList.forEach(item => {
    const key = item.name.toLowerCase().trim();
    
    if (!aggregated[key]) {
      aggregated[key] = {
        name: item.name,
        quantity: 0,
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
    if (item.quantity && item.unit && aggregated[key].unit === item.unit) {
      aggregated[key].quantity += item.quantity;
    } else if (item.quantity && !aggregated[key].unit) {
      aggregated[key].quantity = item.quantity;
      aggregated[key].unit = item.unit;
    }
  });

  return Object.values(aggregated);
};

export const saveRecipeToCollection = (recipe) => {
  const savedRecipes = JSON.parse(localStorage.getItem('savedRecipes') || '[]');
  
  // Check if already saved
  if (savedRecipes.find(r => r.id === recipe.id)) {
    return { success: false, message: 'Recipe already saved!' };
  }
  
  savedRecipes.push(recipe);
  localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
  
  return { success: true, message: 'Recipe saved successfully!' };
};

export const addIngredientsToShoppingList = (ingredients, recipeId, recipeTitle) => {
  const shoppingList = JSON.parse(localStorage.getItem('shoppingList') || '[]');
  
  ingredients.forEach(ingredient => {
    const parsed = parseIngredient(ingredient.original);
    shoppingList.push({
      recipeId,
      recipeTitle,
      name: parsed.name,
      quantity: parsed.quantity,
      unit: parsed.unit,
      original: ingredient.original
    });
  });
  
  localStorage.setItem('shoppingList', JSON.stringify(shoppingList));
};

export const removeRecipeFromCollection = (recipeId) => {
  const savedRecipes = JSON.parse(localStorage.getItem('savedRecipes') || '[]');
  const updated = savedRecipes.filter(recipe => recipe.id !== recipeId);
  localStorage.setItem('savedRecipes', JSON.stringify(updated));
  return updated;
};

export const clearShoppingList = () => {
  localStorage.setItem('shoppingList', JSON.stringify([]));
};

export const removeIngredientFromShoppingList = (ingredientName) => {
  const shoppingList = JSON.parse(localStorage.getItem('shoppingList') || '[]');
  const updated = shoppingList.filter(
    item => item.name.toLowerCase() !== ingredientName.toLowerCase()
  );
  localStorage.setItem('shoppingList', JSON.stringify(updated));
  return updated;
};
