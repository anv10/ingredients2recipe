# BiteBuzz 🐝🍳

A smart recipe discovery platform where you enter your available ingredients and get personalized recipe suggestions!

## Features

- 🔍 **Ingredient-based Search**: Enter what you have, find what you can make
- 🎨 **Beautiful Dark Theme**: Easy on the eyes with cute food doodles
- 📱 **Responsive Design**: Works on all devices
- 🍽️ **Detailed Recipes**: Step-by-step instructions with ingredients list
- ❤️ **Save Recipes**: Save recipes to your personal collection with ingredient checklist
- 🛒 **Smart Shopping Lists**: Auto-aggregates ingredients from multiple recipes with intelligent quantity combining (e.g., 500g + 1kg = 1.5kg)
- 📋 **Recipe Breakdown**: View which recipes need which ingredients and in what quantities
- 💾 **Offline Storage**: All data saved locally in your browser

## Tech Stack

- **Frontend**: React.js, TailwindCSS, React Router
- **Backend**: Express.js, Node.js
- **Database**: MongoDB (optional)
- **API**: Spoonacular Recipe API (optional)

---

## 🚀 Complete Setup Guide

### Prerequisites

Before you begin, make sure you have the following installed:

#### 1. **Node.js** (v14 or higher recommended)
   - **Windows**: Download from [nodejs.org](https://nodejs.org/) and run the installer
   - **macOS**: Download from [nodejs.org](https://nodejs.org/) or use `brew install node`
   - **Linux**: Use your package manager (e.g., `sudo apt install nodejs npm`)
   
   **Verify installation:**
   ```bash
   node --version
   npm --version
   ```
   You should see version numbers for both commands.

#### 2. **Git**
   - **Windows**: Download from [git-scm.com](https://git-scm.com/download/win)
   - **macOS**: Pre-installed or use `brew install git`
   - **Linux**: `sudo apt install git`
   
   **Verify installation:**
   ```bash
   git --version
   ```

#### 3. **MongoDB** (Optional - app works without it)
   - **Option A**: Local installation
     - **Windows**: Download [MongoDB Community Server](https://www.mongodb.com/try/download/community)
     - **macOS**: `brew tap mongodb/brew && brew install mongodb-community`
     - **Linux**: Follow [official guide](https://docs.mongodb.com/manual/administration/install-on-linux/)
   
   - **Option B**: Use MongoDB Atlas (Cloud - Recommended for beginners)
     - Create free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
     - Create a free cluster
     - Get your connection string

#### 4. **Code Editor** (Recommended)
   - [Visual Studio Code](https://code.visualstudio.com/)

---

### 📥 Installation Steps

#### Step 1: Clone the Repository

Open your terminal/command prompt and run:

```bash
git clone https://github.com/anv10/ingredients2recipe.git
cd ingredients2recipe
```

#### Step 2: Install Backend Dependencies

Navigate to the server folder and install packages:

**Windows (Command Prompt or PowerShell):**
```cmd
cd server
npm install
```

**macOS/Linux:**
```bash
cd server
npm install
```

#### Step 3: Install Frontend Dependencies

Navigate to the client folder and install packages:

**Windows (Command Prompt or PowerShell):**
```cmd
cd ..
cd client
npm install
```

**macOS/Linux:**
```bash
cd ../client
npm install
```

#### Step 4: Set Up Environment Variables

Navigate back to the server directory:

**Windows:**
```cmd
cd ..
cd server
```

**macOS/Linux:**
```bash
cd ../server
```

Create a `.env` file in the `server` directory:

**Windows (using Command Prompt):**
```cmd
copy .env.example .env
```

**Windows (using PowerShell):**
```powershell
Copy-Item .env.example .env
```

**macOS/Linux:**
```bash
cp .env.example .env
```

Then edit the `.env` file with a text editor and configure:

```env
PORT=5003

# Optional: Add your MongoDB connection string
# If you skip this, the app will run without database features
MONGODB_URI=mongodb://localhost:27017/bitebuzz
# OR use MongoDB Atlas connection string:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bitebuzz

# Optional: Add Spoonacular API key for real recipe data
# Get free key from: https://spoonacular.com/food-api
# If you skip this, the app will use mock data
SPOONACULAR_API_KEY=your_api_key_here
```

**Note:** The app works perfectly fine without MongoDB and Spoonacular API key. These are optional enhancements.

---

### ▶️ Running the Application

You'll need **TWO terminal windows** - one for backend, one for frontend.

#### Terminal 1: Start the Backend Server

Navigate to the server directory from the project root:

**Windows:**
```cmd
cd server
npm run dev
```

**macOS/Linux:**
```bash
cd server
npm run dev
```

You should see:
```
🚀 Server running on port 5003
🌐 API available at http://localhost:5003
```

**Keep this terminal running!**

#### Terminal 2: Start the Frontend

Open a **NEW** terminal window and navigate to the client directory:

**Windows:**
```cmd
cd path\to\ingredients2recipe\client
npm start
```

**macOS/Linux:**
```bash
cd path/to/ingredients2recipe/client
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

If it doesn't open automatically, manually visit: `http://localhost:3000`

**Keep this terminal running too!**

---

### 🎉 You're Ready!

Both servers should now be running:
- **Frontend**: http://localhost:3000 (React App)
- **Backend**: http://localhost:5003 (API Server)

---

### 🛠️ Troubleshooting

#### Port Already in Use

**Problem:** Error saying port 3000 or 5003 is already in use.

**Solution:**

**Windows:**
```cmd
# Find process using the port
netstat -ano | findstr :5003
# Kill the process (replace PID with the number from above)
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
# Find and kill process on port 5003
lsof -ti:5003 | xargs kill -9
# Or for port 3000
lsof -ti:3000 | xargs kill -9
```

Or change the port in the `.env` file.

#### Module Not Found Errors

**Solution:** Delete `node_modules` and reinstall:

**Windows:**
```cmd
rmdir /s /q node_modules
del package-lock.json
npm install
```

**macOS/Linux:**
```bash
rm -rf node_modules package-lock.json
npm install
```

#### Permission Errors on Windows

**Solution:** Run your terminal as Administrator (right-click → "Run as administrator")

#### npm Command Not Found

**Solution:** Node.js is not installed or not in PATH. Reinstall Node.js and make sure to check "Add to PATH" during installation.

---

### 🔄 Quick Start Scripts

For easier startup, you can use the provided convenience scripts:

**Windows:**
- Simply double-click `start-windows.bat`
- This opens two command windows (one for server, one for client)

**macOS/Linux:**
```bash
./start-unix.sh
```

**Using npm (all platforms):**
```bash
# From project root
npm run dev
```
This requires installing concurrently first:
```bash
npm install
```

Or manually start both servers as described above.

---

### 📦 Building for Production

#### Build Frontend:
```bash
cd client
npm run build
```

This creates an optimized production build in the `client/build` folder.

## 📖 Documentation

- **[User Guide](USER_GUIDE.md)** - 🆕 How to use the new features (Save Recipes, Shopping List)
- **[New Features](NEW_FEATURES.md)** - 🆕 Detailed documentation of recent feature additions
- **[Quick Start Guide](QUICK_START.md)** - One-page reference for all platforms
- **[Windows Setup Guide](SETUP_GUIDE.md)** - Detailed step-by-step guide for Windows users
- **[Sharing Guide](SHARING_GUIDE.md)** - How to share this project with friends
- **[Contributing Guide](CONTRIBUTING.md)** - Guidelines for contributing to the project
- **[Windows Compatibility](WINDOWS_COMPATIBILITY.md)** - Full Windows compatibility details

---

## Usage

1. Enter your available ingredients in the search box
2. Click "Add" to add each ingredient
3. Click "Find Recipes!" to search
4. Browse through recipe results
5. Click on any recipe to view detailed instructions

## 📁 Project Structure

```
ingredients2recipe/
├── 📄 README.md                    # Main documentation
├── 📄 SETUP_GUIDE.md              # Windows setup guide
├── 📄 QUICK_START.md              # Quick reference
├── 📄 SHARING_GUIDE.md            # Share with friends
├── 📄 CONTRIBUTING.md             # Contribution guidelines
├── 📄 WINDOWS_COMPATIBILITY.md    # Windows compatibility details
├── 📄 LICENSE                     # MIT License
├── 📄 package.json                # Root package file
├── 🪟 start-windows.bat           # Windows startup script
├── 🐧 start-unix.sh               # macOS/Linux startup script
│
├── 📁 client/                     # React frontend
│   ├── 📁 public/
│   ├── 📁 src/
│   │   ├── 📁 components/        # Reusable UI components
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   ├── IngredientInput.js
│   │   │   └── RecipeCard.js
│   │   ├── 📁 pages/             # Page components
│   │   │   ├── Home.js
│   │   │   └── RecipeDetail.js
│   │   ├── App.js                # Main app component
│   │   ├── App.css
│   │   └── index.js              # Entry point
│   └── 📄 package.json
│
└── 📁 server/                     # Express backend
    ├── 📁 models/                 # MongoDB models
    │   ├── User.js
    │   └── Recipe.js
    ├── 📁 routes/                 # API routes
    │   ├── recipeRoutes.js
    │   └── userRoutes.js
    ├── index.js                   # Server entry point
    ├── 📄 .env.example            # Environment template
    └── 📄 package.json
```

## API Endpoints

### Recipes
- `GET /api/recipes/search?ingredients=chicken,tomato` - Search recipes by ingredients
- `GET /api/recipes/:id` - Get detailed recipe information
- `POST /api/recipes/save` - Save a recipe to favorites

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id/pantry` - Update pantry ingredients
- `POST /api/users/:id/saved-recipes` - Add recipe to favorites
- `DELETE /api/users/:id/saved-recipes/:recipeId` - Remove from favorites

## Future Enhancements

- [ ] User authentication
- [ ] Image recognition for ingredients
- [ ] Meal planning calendar
- [ ] Shopping list generator
- [ ] Community recipe submissions
- [ ] Nutritional information
- [ ] Dietary filters (vegan, gluten-free, etc.)

## Contributing

Feel free to fork this project and submit pull requests!

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Recipe data powered by [Spoonacular API](https://spoonacular.com/food-api)
- Built with React and Express
- Styled with TailwindCSS

---

Made with 💖 and lots of 🍕 | © 2025 BiteBuzz
