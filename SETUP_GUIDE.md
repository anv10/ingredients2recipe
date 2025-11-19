# 🚀 BiteBuzz Setup Guide for Windows

This is a step-by-step guide specifically for Windows users to set up and run BiteBuzz on your laptop.

## 📋 What You Need

Before starting, you need to install:
1. Node.js (JavaScript runtime)
2. Git (version control)

## Step 1: Install Node.js

1. Go to [https://nodejs.org/](https://nodejs.org/)
2. Download the **LTS (Long Term Support)** version
3. Run the installer (`.msi` file)
4. **Important**: During installation, make sure the checkbox **"Automatically install necessary tools"** is checked
5. Click through the installer using default settings
6. Restart your computer after installation

**Verify Installation:**
1. Press `Win + R`, type `cmd`, and press Enter
2. In the Command Prompt, type:
   ```cmd
   node --version
   ```
   You should see something like `v18.17.0` or similar
3. Type:
   ```cmd
   npm --version
   ```
   You should see something like `9.8.1` or similar

If you see version numbers, you're good to go! ✅

## Step 2: Install Git

1. Go to [https://git-scm.com/download/win](https://git-scm.com/download/win)
2. Download will start automatically
3. Run the installer
4. Use default settings (just keep clicking "Next")
5. Finish the installation

**Verify Installation:**
1. Open Command Prompt (`Win + R`, type `cmd`, press Enter)
2. Type:
   ```cmd
   git --version
   ```
   You should see something like `git version 2.40.0`

## Step 3: Download the Project

1. Open Command Prompt
2. Navigate to where you want to save the project. For example, to save it in Documents:
   ```cmd
   cd Documents
   ```
3. Clone the project:
   ```cmd
   git clone https://github.com/anv10/ingredients2recipe.git
   ```
4. Navigate into the project folder:
   ```cmd
   cd ingredients2recipe
   ```

## Step 4: Install Project Dependencies

Now we need to install all the required packages for both the backend and frontend.

### Install Backend Dependencies:
```cmd
cd server
npm install
```
Wait for it to complete (may take 2-3 minutes).

### Install Frontend Dependencies:
```cmd
cd ..
cd client
npm install
```
Wait for it to complete (may take 3-5 minutes).

## Step 5: Set Up Configuration

1. Navigate to the server folder:
   ```cmd
   cd ..
   cd server
   ```

2. Create a configuration file:
   ```cmd
   copy .env.example .env
   ```

3. Open the `.env` file with Notepad:
   ```cmd
   notepad .env
   ```

4. You'll see something like this:
   ```
   PORT=5003
   MONGODB_URI=your_mongodb_connection_string_here
   SPOONACULAR_API_KEY=your_api_key_here
   ```

5. **For now, you can leave it as is!** The app works without MongoDB and API key.
   - MongoDB is optional (for saving favorites)
   - API key is optional (the app has mock data)

6. Save and close Notepad

## Step 6: Run the Application

You need to run TWO things at the same time:
1. The backend server (API)
2. The frontend (Website)

### Option A: Easy Way (Automatic)

1. Go back to the project root:
   ```cmd
   cd ..
   ```

2. Double-click the file named `start-windows.bat`
   - This will open two command prompt windows
   - One for backend (server)
   - One for frontend (website)
   - **DON'T CLOSE THESE WINDOWS!**

3. Your browser should automatically open to `http://localhost:3000`

### Option B: Manual Way

**Terminal 1 (Backend):**
1. Open Command Prompt
2. Navigate to project:
   ```cmd
   cd Documents\ingredients2recipe\server
   ```
3. Start the server:
   ```cmd
   npm run dev
   ```
4. Wait until you see: "Server running on port 5003"
5. **Keep this window open!**

**Terminal 2 (Frontend):**
1. Open a NEW Command Prompt window
2. Navigate to project:
   ```cmd
   cd Documents\ingredients2recipe\client
   ```
3. Start the frontend:
   ```cmd
   npm start
   ```
4. Wait for the browser to open automatically
5. **Keep this window open too!**

## 🎉 You're Done!

The app should now be running at:
- **Website**: http://localhost:3000
- **Backend API**: http://localhost:5003

## 🛑 How to Stop the Application

Simply close both Command Prompt windows (the ones running the servers).

## ❓ Common Issues

### Issue: "Port 3000 is already in use"

**Solution:**
1. Open Command Prompt as Administrator (right-click → Run as administrator)
2. Type:
   ```cmd
   netstat -ano | findstr :3000
   ```
3. Note the number at the end (PID)
4. Kill the process:
   ```cmd
   taskkill /PID <number> /F
   ```
5. Try running the app again

### Issue: "npm is not recognized"

**Solution:** Node.js is not installed properly or not in PATH.
1. Uninstall Node.js from Control Panel
2. Reinstall Node.js from [nodejs.org](https://nodejs.org/)
3. Make sure to check "Add to PATH" during installation
4. Restart your computer

### Issue: "git is not recognized"

**Solution:** Git is not installed or not in PATH.
1. Reinstall Git from [git-scm.com](https://git-scm.com/)
2. During installation, select "Use Git from Windows Command Prompt"
3. Restart your computer

### Issue: Application won't start or shows errors

**Solution:** Try clean reinstall:
1. Navigate to server folder:
   ```cmd
   cd server
   ```
2. Delete node_modules:
   ```cmd
   rmdir /s /q node_modules
   del package-lock.json
   ```
3. Reinstall:
   ```cmd
   npm install
   ```
4. Repeat for client folder:
   ```cmd
   cd ..\client
   rmdir /s /q node_modules
   del package-lock.json
   npm install
   ```

## 📞 Need Help?

If you're stuck:
1. Take a screenshot of the error message
2. Share it with the developer
3. Include which step you're stuck on

## 🎓 What Each Part Does

- **Node.js**: Runs JavaScript code outside the browser
- **npm**: Package manager (installs libraries/dependencies)
- **Git**: Downloads and manages code versions
- **Backend (server)**: Handles recipe searches and data
- **Frontend (client)**: The website you interact with

## 🎨 Using the App

1. Enter ingredients you have (e.g., "chicken", "tomato", "rice")
2. Click "Add" after each ingredient
3. Click "Find Recipes!"
4. Browse through recipe results
5. Click any recipe to see detailed instructions

Enjoy cooking! 🍳👨‍🍳👩‍🍳
