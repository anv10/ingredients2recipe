const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  savedRecipes: [{
    id: String,
    title: String,
    image: String,
    readyInMinutes: Number,
    servings: Number,
    usedIngredientCount: Number,
    totalIngredients: Number,
    extendedIngredients: [{
      original: String
    }],
    instructions: String,
    savedAt: {
      type: Date,
      default: Date.now
    }
  }],
  shoppingList: [{
    recipeId: String,
    recipeTitle: String,
    name: String,
    quantity: Number,
    unit: String,
    original: String,
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  pantryIngredients: [{
    type: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt timestamp before saving
userSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('User', userSchema);
