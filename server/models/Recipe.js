const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  spoonacularId: {
    type: Number,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  image: String,
  readyInMinutes: Number,
  servings: Number,
  summary: String,
  ingredients: [{
    name: String,
    amount: String
  }],
  instructions: String,
  savedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Recipe', recipeSchema);
