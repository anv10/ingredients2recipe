const express = require('express');
const router = express.Router();
const axios = require('axios');
const Recipe = require('../models/Recipe');

// Search recipes by ingredients
router.get('/search', async (req, res) => {
  try {
    const { ingredients } = req.query;
    
    if (!ingredients) {
      return res.status(400).json({ error: 'Ingredients are required' });
    }

    const apiKey = process.env.SPOONACULAR_API_KEY;
    
    if (!apiKey || apiKey === 'your_api_key_here') {
      // Generate dynamic mock data based on user input
      const userIngredients = ingredients.split(',').map(ing => ing.trim().toLowerCase());
      
      // Recipe database with ingredients
      const recipeDatabase = [
        {
          id: 1,
          title: "Classic Chicken Curry",
          ingredients: ["chicken", "onion", "tomato", "curry powder", "coconut milk", "garlic", "ginger"],
          missedIngredients: ["curry powder", "coconut milk", "ginger"]
        },
        {
          id: 2,
          title: "Simple Pasta Primavera",
          ingredients: ["pasta", "tomato", "basil", "parmesan", "garlic", "olive oil"],
          missedIngredients: ["basil", "parmesan"]
        },
        {
          id: 3,
          title: "Veggie Stir Fry",
          ingredients: ["carrot", "broccoli", "onion", "garlic", "soy sauce", "sesame oil", "rice"],
          missedIngredients: ["soy sauce", "sesame oil"]
        },
        {
          id: 4,
          title: "Tomato Basil Soup",
          ingredients: ["tomato", "basil", "onion", "garlic", "cream", "vegetable broth"],
          missedIngredients: ["cream", "vegetable broth"]
        },
        {
          id: 5,
          title: "Garlic Butter Chicken",
          ingredients: ["chicken", "butter", "garlic", "lemon", "parsley", "salt", "pepper"],
          missedIngredients: ["butter", "lemon", "parsley"]
        },
        {
          id: 6,
          title: "Egg Fried Rice",
          ingredients: ["rice", "egg", "soy sauce", "carrot", "peas", "garlic", "onion"],
          missedIngredients: ["soy sauce", "peas"]
        },
        {
          id: 7,
          title: "Simple Omelette",
          ingredients: ["egg", "cheese", "milk", "butter", "salt", "pepper"],
          missedIngredients: ["cheese", "milk", "butter"]
        },
        {
          id: 8,
          title: "Vegetable Soup",
          ingredients: ["carrot", "potato", "onion", "celery", "vegetable broth", "tomato"],
          missedIngredients: ["celery", "vegetable broth", "potato"]
        },
        {
          id: 9,
          title: "Garlic Bread",
          ingredients: ["bread", "garlic", "butter", "parsley", "parmesan"],
          missedIngredients: ["butter", "parsley"]
        },
        {
          id: 10,
          title: "Chicken Noodle Soup",
          ingredients: ["chicken", "noodles", "carrot", "celery", "onion", "chicken broth"],
          missedIngredients: ["noodles", "celery", "chicken broth"]
        },
        {
          id: 11,
          title: "Caprese Salad",
          ingredients: ["tomato", "mozzarella", "basil", "olive oil", "balsamic vinegar"],
          missedIngredients: ["mozzarella", "balsamic vinegar"]
        },
        {
          id: 12,
          title: "Rice and Beans",
          ingredients: ["rice", "beans", "onion", "garlic", "cumin", "tomato"],
          missedIngredients: ["beans", "cumin"]
        }
      ];

      // Match recipes with user ingredients
      const matchedRecipes = recipeDatabase.map(recipe => {
        const used = recipe.ingredients.filter(ing => 
          userIngredients.some(userIng => ing.includes(userIng) || userIng.includes(ing))
        );
        const missed = recipe.ingredients.filter(ing => 
          !userIngredients.some(userIng => ing.includes(userIng) || userIng.includes(ing))
        );

        return {
          id: recipe.id,
          title: recipe.title,
          usedIngredientCount: used.length,
          totalIngredients: recipe.ingredients.length,
          usedIngredients: used.map(name => ({ name })),
          missedIngredients: missed.map(name => ({ name })),
          matchScore: used.length
        };
      })
      .filter(recipe => recipe.usedIngredientCount > 0) // Only show recipes with at least 1 matching ingredient
      .sort((a, b) => b.matchScore - a.matchScore) // Sort by most matching ingredients
      .slice(0, 12); // Return top 12 matches

      return res.json(matchedRecipes);
    }

    // Call Spoonacular API
    const response = await axios.get(
      `https://api.spoonacular.com/recipes/findByIngredients`,
      {
        params: {
          ingredients: ingredients,
          number: 12,
          ranking: 1,
          apiKey: apiKey
        }
      }
    );

    // Format the response
    const recipes = response.data.map(recipe => ({
      id: recipe.id,
      title: recipe.title,
      image: recipe.image,
      usedIngredientCount: recipe.usedIngredientCount,
      totalIngredients: recipe.usedIngredientCount + recipe.missedIngredientCount,
      usedIngredients: recipe.usedIngredients,
      missedIngredients: recipe.missedIngredients
    }));

    res.json(recipes);
  } catch (error) {
    console.error('Error searching recipes:', error);
    res.status(500).json({ error: 'Failed to fetch recipes' });
  }
});

// Get recipe details by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const apiKey = process.env.SPOONACULAR_API_KEY;

    if (!apiKey || apiKey === 'your_api_key_here') {
      // Detailed recipe database for mock data
      const recipeDetails = {
        1: {
          title: "Classic Chicken Curry",
          readyInMinutes: 45,
          servings: 4,
          summary: "A rich and flavorful chicken curry with aromatic spices and creamy coconut milk.",
          extendedIngredients: [
            { original: "500g chicken breast, cubed" },
            { original: "2 onions, diced" },
            { original: "3 tomatoes, chopped" },
            { original: "3 cloves garlic, minced" },
            { original: "1 inch ginger, grated" },
            { original: "3 tbsp curry powder" },
            { original: "400ml coconut milk" }
          ],
          instructions: "1. Heat 2 tbsp oil in a large pan over medium heat.\n\n2. Add diced onions and cook until golden brown, about 5-7 minutes.\n\n3. Add minced garlic and grated ginger, cook for 1 minute until fragrant.\n\n4. Add chicken cubes and cook until lightly browned on all sides.\n\n5. Stir in curry powder and cook for 2 minutes to release the flavors.\n\n6. Add chopped tomatoes and cook until they break down, about 5 minutes.\n\n7. Pour in coconut milk and bring to a simmer.\n\n8. Cover and cook for 20-25 minutes until chicken is cooked through.\n\n9. Season with salt to taste.\n\n10. Serve hot with rice or naan bread!"
        },
        2: {
          title: "Simple Pasta Primavera",
          readyInMinutes: 25,
          servings: 4,
          summary: "A light and fresh pasta dish loaded with seasonal vegetables and aromatic herbs.",
          extendedIngredients: [
            { original: "400g pasta" },
            { original: "3 tomatoes, diced" },
            { original: "Fresh basil leaves" },
            { original: "3 cloves garlic, minced" },
            { original: "50g parmesan cheese, grated" },
            { original: "3 tbsp olive oil" }
          ],
          instructions: "1. Cook pasta according to package directions in salted boiling water.\n\n2. While pasta cooks, heat olive oil in a large pan.\n\n3. Add minced garlic and sauté for 1 minute.\n\n4. Add diced tomatoes and cook for 5 minutes until softened.\n\n5. Drain pasta and add to the pan with tomatoes.\n\n6. Toss everything together over low heat.\n\n7. Add torn basil leaves and mix well.\n\n8. Season with salt and pepper to taste.\n\n9. Serve immediately with grated parmesan on top!"
        },
        3: {
          title: "Veggie Stir Fry",
          readyInMinutes: 20,
          servings: 3,
          summary: "A quick and healthy stir fry packed with colorful vegetables and savory sauce.",
          extendedIngredients: [
            { original: "2 carrots, sliced" },
            { original: "1 head broccoli, florets" },
            { original: "1 onion, sliced" },
            { original: "3 cloves garlic, minced" },
            { original: "3 tbsp soy sauce" },
            { original: "1 tbsp sesame oil" },
            { original: "Cooked rice for serving" }
          ],
          instructions: "1. Heat sesame oil in a wok or large pan over high heat.\n\n2. Add sliced onions and stir fry for 2 minutes.\n\n3. Add minced garlic and cook for 30 seconds.\n\n4. Add carrot slices and cook for 3 minutes.\n\n5. Add broccoli florets and stir fry for 4 minutes.\n\n6. Pour in soy sauce and toss everything together.\n\n7. Cook for another 2 minutes until vegetables are tender-crisp.\n\n8. Serve hot over cooked rice!"
        },
        4: {
          title: "Tomato Basil Soup",
          readyInMinutes: 30,
          servings: 4,
          summary: "A comforting and creamy tomato soup with fresh basil.",
          extendedIngredients: [
            { original: "6 large tomatoes, chopped" },
            { original: "Fresh basil leaves" },
            { original: "1 onion, diced" },
            { original: "3 cloves garlic, minced" },
            { original: "200ml cream" },
            { original: "500ml vegetable broth" }
          ],
          instructions: "1. Heat oil in a pot, add onions and cook until soft.\n\n2. Add garlic and cook for 1 minute.\n\n3. Add tomatoes and cook for 10 minutes.\n\n4. Pour in vegetable broth and simmer for 15 minutes.\n\n5. Blend until smooth using an immersion blender.\n\n6. Stir in cream and torn basil leaves.\n\n7. Season with salt and pepper.\n\n8. Serve hot with crusty bread!"
        },
        5: {
          title: "Garlic Butter Chicken",
          readyInMinutes: 30,
          servings: 4,
          summary: "Juicy chicken breasts cooked in a rich garlic butter sauce.",
          extendedIngredients: [
            { original: "4 chicken breasts" },
            { original: "4 tbsp butter" },
            { original: "6 cloves garlic, minced" },
            { original: "1 lemon, juiced" },
            { original: "Fresh parsley, chopped" },
            { original: "Salt and pepper to taste" }
          ],
          instructions: "1. Season chicken with salt and pepper.\n\n2. Heat 2 tbsp butter in a pan over medium-high heat.\n\n3. Cook chicken for 6-7 minutes per side until golden.\n\n4. Remove chicken and set aside.\n\n5. Add remaining butter and garlic to the pan.\n\n6. Cook garlic for 1 minute until fragrant.\n\n7. Add lemon juice and parsley.\n\n8. Return chicken to pan and coat with sauce.\n\n9. Serve immediately!"
        },
        6: {
          title: "Egg Fried Rice",
          readyInMinutes: 15,
          servings: 3,
          summary: "Quick and satisfying fried rice with scrambled eggs and vegetables.",
          extendedIngredients: [
            { original: "3 cups cooked rice, cold" },
            { original: "3 eggs, beaten" },
            { original: "2 tbsp soy sauce" },
            { original: "1 carrot, diced" },
            { original: "1/2 cup peas" },
            { original: "2 cloves garlic, minced" },
            { original: "1 onion, diced" }
          ],
          instructions: "1. Heat oil in a wok over high heat.\n\n2. Scramble eggs and set aside.\n\n3. Add more oil, cook garlic and onion.\n\n4. Add carrots and peas, stir fry for 3 minutes.\n\n5. Add cold rice and break up any clumps.\n\n6. Pour soy sauce over rice and mix well.\n\n7. Add scrambled eggs back and toss.\n\n8. Serve hot!"
        },
        7: {
          title: "Simple Omelette",
          readyInMinutes: 10,
          servings: 1,
          summary: "A fluffy and delicious omelette perfect for breakfast.",
          extendedIngredients: [
            { original: "3 eggs" },
            { original: "50g cheese, grated" },
            { original: "2 tbsp milk" },
            { original: "1 tbsp butter" },
            { original: "Salt and pepper to taste" }
          ],
          instructions: "1. Beat eggs with milk, salt, and pepper.\n\n2. Heat butter in a non-stick pan.\n\n3. Pour in egg mixture.\n\n4. Let it cook without stirring for 2 minutes.\n\n5. Add cheese on one half.\n\n6. Fold omelette in half.\n\n7. Cook for 1 more minute.\n\n8. Slide onto plate and serve!"
        },
        8: {
          title: "Vegetable Soup",
          readyInMinutes: 40,
          servings: 6,
          summary: "A hearty and nutritious vegetable soup perfect for any season.",
          extendedIngredients: [
            { original: "2 carrots, diced" },
            { original: "2 potatoes, cubed" },
            { original: "1 onion, diced" },
            { original: "2 celery stalks, chopped" },
            { original: "1 liter vegetable broth" },
            { original: "2 tomatoes, chopped" }
          ],
          instructions: "1. Heat oil in a large pot.\n\n2. Sauté onion and celery for 5 minutes.\n\n3. Add carrots and potatoes, cook for 5 minutes.\n\n4. Add tomatoes and vegetable broth.\n\n5. Bring to a boil, then reduce heat.\n\n6. Simmer for 25 minutes until vegetables are tender.\n\n7. Season with salt, pepper, and herbs.\n\n8. Serve hot with bread!"
        },
        9: {
          title: "Garlic Bread",
          readyInMinutes: 15,
          servings: 4,
          summary: "Crispy and buttery garlic bread that's perfect as a side dish.",
          extendedIngredients: [
            { original: "1 French bread loaf" },
            { original: "5 cloves garlic, minced" },
            { original: "100g butter, softened" },
            { original: "2 tbsp fresh parsley, chopped" },
            { original: "50g parmesan cheese, grated" }
          ],
          instructions: "1. Preheat oven to 200°C (400°F).\n\n2. Mix butter, garlic, and parsley together.\n\n3. Slice bread in half lengthwise.\n\n4. Spread garlic butter generously on both halves.\n\n5. Sprinkle parmesan cheese on top.\n\n6. Bake for 10-12 minutes until golden and crispy.\n\n7. Slice and serve warm!"
        },
        10: {
          title: "Chicken Noodle Soup",
          readyInMinutes: 35,
          servings: 4,
          summary: "Classic comfort food - warm and satisfying chicken noodle soup.",
          extendedIngredients: [
            { original: "300g chicken breast, diced" },
            { original: "200g noodles" },
            { original: "2 carrots, sliced" },
            { original: "2 celery stalks, chopped" },
            { original: "1 onion, diced" },
            { original: "1 liter chicken broth" }
          ],
          instructions: "1. Bring chicken broth to a boil in a large pot.\n\n2. Add diced chicken and cook for 10 minutes.\n\n3. Add onion, carrots, and celery.\n\n4. Simmer for 15 minutes.\n\n5. Add noodles and cook according to package directions.\n\n6. Season with salt, pepper, and herbs.\n\n7. Serve hot with a sprinkle of parsley!"
        },
        11: {
          title: "Caprese Salad",
          readyInMinutes: 10,
          servings: 2,
          summary: "A fresh and simple Italian salad with tomatoes, mozzarella, and basil.",
          extendedIngredients: [
            { original: "3 large tomatoes, sliced" },
            { original: "250g fresh mozzarella, sliced" },
            { original: "Fresh basil leaves" },
            { original: "3 tbsp olive oil" },
            { original: "1 tbsp balsamic vinegar" }
          ],
          instructions: "1. Arrange tomato and mozzarella slices alternately on a plate.\n\n2. Tuck basil leaves between the slices.\n\n3. Drizzle with olive oil and balsamic vinegar.\n\n4. Season with salt and pepper.\n\n5. Let sit for 5 minutes before serving.\n\n6. Serve as a refreshing appetizer or side dish!"
        },
        12: {
          title: "Rice and Beans",
          readyInMinutes: 30,
          servings: 4,
          summary: "A hearty and protein-rich dish that's simple and satisfying.",
          extendedIngredients: [
            { original: "2 cups cooked rice" },
            { original: "400g black beans, canned" },
            { original: "1 onion, diced" },
            { original: "3 cloves garlic, minced" },
            { original: "1 tsp cumin" },
            { original: "2 tomatoes, diced" }
          ],
          instructions: "1. Heat oil in a pan, sauté onion until soft.\n\n2. Add garlic and cumin, cook for 1 minute.\n\n3. Add diced tomatoes and cook for 5 minutes.\n\n4. Drain and rinse beans, add to the pan.\n\n5. Cook for 10 minutes, stirring occasionally.\n\n6. Season with salt and pepper.\n\n7. Serve beans over cooked rice.\n\n8. Garnish with cilantro if desired!"
        }
      };

      const recipe = recipeDetails[id] || recipeDetails[1];
      
      return res.json({
        id: id,
        title: recipe.title,
        readyInMinutes: recipe.readyInMinutes,
        servings: recipe.servings,
        summary: recipe.summary,
        extendedIngredients: recipe.extendedIngredients,
        instructions: recipe.instructions
      });
    }

    // Call Spoonacular API for detailed recipe info
    const response = await axios.get(
      `https://api.spoonacular.com/recipes/${id}/information`,
      {
        params: {
          apiKey: apiKey
        }
      }
    );

    const recipe = response.data;
    
    res.json({
      id: recipe.id,
      title: recipe.title,
      image: recipe.image,
      readyInMinutes: recipe.readyInMinutes,
      servings: recipe.servings,
      summary: recipe.summary,
      extendedIngredients: recipe.extendedIngredients,
      instructions: recipe.instructions || recipe.analyzedInstructions?.[0]?.steps?.map((step, idx) => 
        `${idx + 1}. ${step.step}`
      ).join('\n\n')
    });
  } catch (error) {
    console.error('Error fetching recipe details:', error);
    res.status(500).json({ error: 'Failed to fetch recipe details' });
  }
});

// Save a recipe to user's favorites
router.post('/save', async (req, res) => {
  try {
    const { userId, recipeData } = req.body;
    
    // Check if recipe already exists
    let recipe = await Recipe.findOne({ spoonacularId: recipeData.id });
    
    if (!recipe) {
      recipe = new Recipe({
        spoonacularId: recipeData.id,
        title: recipeData.title,
        image: recipeData.image,
        readyInMinutes: recipeData.readyInMinutes,
        servings: recipeData.servings,
        summary: recipeData.summary,
        ingredients: recipeData.ingredients,
        instructions: recipeData.instructions
      });
      await recipe.save();
    }
    
    res.json({ message: 'Recipe saved successfully', recipe });
  } catch (error) {
    console.error('Error saving recipe:', error);
    res.status(500).json({ error: 'Failed to save recipe' });
  }
});

module.exports = router;
