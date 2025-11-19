# 🎯 User Guide: New Features

## Navigation

### Updated Navbar
```
🐝 BiteBuzz    [Home]  [My Recipes]  [🛒 Shopping List]
```

- **Home**: Search for recipes by ingredients
- **My Recipes**: View your saved recipes
- **🛒 Shopping List**: See aggregated shopping list

---

## Feature 1: Save Recipe with Ingredient Checklist

### Step-by-Step:

1. **Find a recipe** on the home page
2. **Click on it** to view details
3. **Click "❤️ Save Recipe"** button
4. **Modal appears** showing all ingredients

### In the Modal:
```
┌─────────────────────────────────────────┐
│ Which ingredients do you have?          │
│ Check what you own, rest goes to list   │
├─────────────────────────────────────────┤
│ ☑ 500g chicken breast (✓ You have this) │
│ ☐ 2 onions (○ Need to buy)              │
│ ☐ 3 tomatoes (○ Need to buy)            │
│ ☑ 2 cloves garlic (✓ You have this)     │
│ ☐ 400ml coconut milk (○ Need to buy)    │
├─────────────────────────────────────────┤
│  [Cancel]  [💾 Save Recipe]             │
└─────────────────────────────────────────┘
```

5. **Check ingredients** you already have
6. **Click "💾 Save Recipe"**
7. **Recipe saved** to My Recipes
8. **Unchecked ingredients** added to Shopping List

---

## Feature 2: My Recipes Page

View all your saved recipes:

```
┌─────────────────────────────────────────┐
│  My Recipes                              │
│  3 recipes saved                         │
├─────────────────────────────────────────┤
│                                       ×  │
│  [Chicken Curry Image]                   │
│  Chicken Curry                           │
│  ⏱️ 45 mins  🍽️ 4 servings              │
└─────────────────────────────────────────┘
```

- Click recipe to view details
- Click **×** to remove from collection

---

## Feature 3: Shopping List

### Main View:
```
┌─────────────────────────────────────────┐
│  Shopping List                    🗑️ Clear All │
├─────────────────────────────────────────┤
│  📊 Stats:                               │
│  5 Unique Ingredients                    │
│  2 Recipes                               │
│  8 Total Items                           │
├─────────────────────────────────────────┤
│  Chicken                              × │
│  1.5 kg                                  │
│  [Curry] [Stir Fry]                     │
│  📋 View recipe breakdown →              │
├─────────────────────────────────────────┤
│  Onions                               × │
│  4 piece(s)                              │
│  [Curry] [Pasta]                        │
│  📋 View recipe breakdown →              │
└─────────────────────────────────────────┘
```

### Quantity Aggregation Example:
- **Recipe 1 (Curry)**: 500g chicken
- **Recipe 2 (Stir Fry)**: 1kg chicken
- **Shopping List Shows**: **1.5kg chicken** ✨

---

## Feature 4: Recipe Breakdown Modal

Click "📋 View recipe breakdown" on any ingredient:

```
┌─────────────────────────────────────────┐
│  Chicken                                 │
│  Quantity breakdown by recipe            │
├─────────────────────────────────────────┤
│  Chicken Curry                           │
│  500g chicken breast, cubed              │
│  500 g                                   │
├─────────────────────────────────────────┤
│  Chicken Stir Fry                        │
│  1kg chicken thigh, sliced               │
│  1000 g                                  │
├─────────────────────────────────────────┤
│  Total: 1500 g                           │
├─────────────────────────────────────────┤
│  [Close]                                 │
└─────────────────────────────────────────┘
```

Shows:
- Which recipes need this ingredient
- How much each recipe requires
- Total quantity to buy

---

## Quick Actions

### On Recipe Detail Page:

**Option 1: Save with Selection**
```
[❤️ Save Recipe] → Opens checklist → Select what you have
```

**Option 2: Add All**
```
[📋 Add All to Shopping List] → Adds everything → Goes to list
```

---

## Tips & Tricks

### ✅ Smart Shopping
1. Save multiple recipes
2. Check shopping list
3. See combined quantities
4. Print list (🖨️ button)
5. Shop once for all recipes!

### ✅ Ingredient Management
- Remove items as you buy them
- View which recipe needs what
- Clear entire list when done

### ✅ Recipe Collection
- Save unlimited recipes
- Quick access from My Recipes
- Remove recipes you've tried

---

## Data Storage

All data saved in your browser:
- ✅ Works offline
- ✅ No account needed
- ✅ Private to your device

**Note**: Clearing browser data removes saved recipes and shopping list.

---

## Example Workflow

### Scenario: Planning Dinner for the Week

1. **Monday**: Search "chicken recipes"
   - Find "Chicken Curry"
   - Save it (mark what you have)

2. **Tuesday**: Search "pasta recipes"
   - Find "Pasta Primavera"  
   - Save it (mark ingredients)

3. **Wednesday**: Search "vegetarian"
   - Find "Veggie Stir Fry"
   - Save it

4. **Check Shopping List**:
   ```
   Chicken: 500g (from Curry)
   Pasta: 400g (from Primavera)
   Onions: 3 (1 Curry + 2 Primavera)
   Tomatoes: 5 (3 Curry + 2 Primavera)
   Broccoli: 300g (from Stir Fry)
   ...
   ```

5. **Print List** → Shop once → Cook all week! 🎉

---

## Enjoy Your New Features! 🍳👨‍🍳

Happy cooking! 🐝🍽️
