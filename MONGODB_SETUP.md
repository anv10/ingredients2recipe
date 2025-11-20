# MongoDB Integration Guide

## Overview

BiteBuzz now stores all user data in MongoDB instead of just localStorage. This enables:
- ✅ Cross-device synchronization
- ✅ Data persistence across browser sessions
- ✅ Backup and recovery
- ✅ Multi-user support

## How It Works

### User Identification
Each user gets a unique ID stored in localStorage (`bitebuzz_userId`). This ID is automatically generated on first visit and persists across sessions.

### Data Storage
All data is stored in MongoDB under the user's ID:
- **Saved Recipes**: Full recipe objects with ingredients and instructions
- **Shopping List**: Ingredient items linked to recipes
- **Pantry Ingredients**: User's available ingredients (future feature)

### Automatic Fallback
If the MongoDB server is unavailable, the app automatically falls back to localStorage, ensuring the app always works.

## Setup

### 1. Configure MongoDB Connection

Edit `server/.env`:

```env
PORT=5003
MONGODB_URI=mongodb://localhost:27017/bitebuzz
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bitebuzz
```

### 2. Start MongoDB Locally (Optional)

**macOS:**
```bash
brew services start mongodb-community
```

**Windows:**
```cmd
net start MongoDB
```

**Linux:**
```bash
sudo systemctl start mongod
```

### 3. Or Use MongoDB Atlas (Recommended)

1. Create free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Add to `server/.env`

### 4. Start the Application

```bash
# Terminal 1: Start backend
cd server
npm run dev

# Terminal 2: Start frontend
cd client
npm start
```

## API Endpoints

### Saved Recipes

- `GET /api/users/:userId/saved-recipes` - Get all saved recipes
- `POST /api/users/:userId/saved-recipes` - Save a recipe
- `DELETE /api/users/:userId/saved-recipes/:recipeId` - Remove a recipe

### Shopping List

- `GET /api/users/:userId/shopping-list` - Get shopping list
- `POST /api/users/:userId/shopping-list` - Add items to list
- `DELETE /api/users/:userId/shopping-list/:ingredientName` - Remove ingredient
- `DELETE /api/users/:userId/shopping-list` - Clear entire list

### User Data

- `GET /api/users/:userId` - Get or create user profile
- `PUT /api/users/:userId/pantry` - Update pantry ingredients

## Data Model

### User Schema

```javascript
{
  userId: String (unique),
  savedRecipes: [{
    id: String,
    title: String,
    image: String,
    readyInMinutes: Number,
    servings: Number,
    extendedIngredients: [{ original: String }],
    instructions: String,
    savedAt: Date
  }],
  shoppingList: [{
    recipeId: String,
    recipeTitle: String,
    name: String,
    quantity: Number,
    unit: String,
    original: String,
    addedAt: Date
  }],
  pantryIngredients: [String],
  createdAt: Date,
  updatedAt: Date
}
```

## Migration from localStorage

Your existing localStorage data will automatically be used as fallback if MongoDB is unavailable. To migrate existing data to MongoDB:

1. Start the app with MongoDB connected
2. Open browser console
3. Run:

```javascript
// Get existing data from localStorage
const savedRecipes = JSON.parse(localStorage.getItem('savedRecipes') || '[]');
const shoppingList = JSON.parse(localStorage.getItem('shoppingList') || '[]');

// Save each recipe
for (const recipe of savedRecipes) {
  await fetch('http://localhost:5003/api/users/' + localStorage.getItem('bitebuzz_userId') + '/saved-recipes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ recipe })
  });
}

// Save shopping list
if (shoppingList.length > 0) {
  await fetch('http://localhost:5003/api/users/' + localStorage.getItem('bitebuzz_userId') + '/shopping-list', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: shoppingList })
  });
}

console.log('Migration complete!');
```

## Viewing Data in MongoDB

### Using MongoDB Compass (GUI)

1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to your MongoDB instance
3. Navigate to `bitebuzz` database → `users` collection

### Using MongoDB Shell

```bash
mongosh

use bitebuzz
db.users.find().pretty()
```

## Export/Backup Data

### From MongoDB

```bash
# Export all users
mongoexport --db=bitebuzz --collection=users --out=bitebuzz-backup.json

# Import backup
mongoimport --db=bitebuzz --collection=users --file=bitebuzz-backup.json
```

### From Browser

Open console and run:

```javascript
const userId = localStorage.getItem('bitebuzz_userId');
const response = await fetch(`http://localhost:5003/api/users/${userId}`);
const userData = await response.json();

const blob = new Blob([JSON.stringify(userData, null, 2)], { type: 'application/json' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'bitebuzz-user-backup.json';
a.click();
```

## Troubleshooting

### MongoDB Connection Failed

**Problem:** Server shows "MongoDB connection error"

**Solutions:**
1. Check if MongoDB is running: `mongosh` or check MongoDB Compass
2. Verify `MONGODB_URI` in `server/.env`
3. For Atlas: Check IP whitelist and credentials
4. App will work with localStorage fallback

### Data Not Syncing

**Problem:** Changes in one browser tab not reflected in another

**Solution:** Refresh the page. Currently, real-time sync is not implemented. You can add WebSocket support for live updates.

### User ID Changed

**Problem:** Lost all saved data after clearing browser data

**Solution:** 
- Export data regularly using backup scripts
- User ID is in localStorage, so clearing browser data creates new user
- Consider adding account system with login for persistent IDs

## Future Enhancements

- [ ] Real-time sync across devices with WebSocket
- [ ] User authentication system
- [ ] Social features (share recipes)
- [ ] Recipe ratings and reviews
- [ ] Meal planning calendar
- [ ] Grocery store organization

## Security Notes

- Currently no authentication - user ID is client-generated
- For production: Add proper authentication (JWT, OAuth)
- Validate all inputs on server side
- Use environment variables for sensitive data
- Enable CORS only for trusted origins

---

**Your data is now safely stored in MongoDB!** 🎉
