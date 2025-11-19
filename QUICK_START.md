# 🚀 Quick Reference Card - BiteBuzz

## Quick Setup (First Time Only)

### 1️⃣ Install Prerequisites
- [ ] Node.js from [nodejs.org](https://nodejs.org/)
- [ ] Git from [git-scm.com](https://git-scm.com/)

### 2️⃣ Download & Install
```bash
git clone https://github.com/anv10/ingredients2recipe.git
cd ingredients2recipe
cd server && npm install
cd ../client && npm install
```

### 3️⃣ Configure (Optional)
```bash
cd server
cp .env.example .env
# Edit .env if needed (works without changes)
```

---

## Running the App

### Windows
**Easy way:** Double-click `start-windows.bat`

**Manual way:**
```cmd
# Terminal 1
cd server
npm run dev

# Terminal 2 (new window)
cd client
npm start
```

### macOS/Linux
**Easy way:**
```bash
./start-unix.sh
```

**Manual way:**
```bash
# Terminal 1
cd server
npm run dev

# Terminal 2
cd client
npm start
```

---

## Accessing the App

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5003
- **Keep both terminal windows open!**

---

## Common Commands

### Stop the App
- Close both terminal/command windows
- Or press `Ctrl+C` in each terminal

### Update Dependencies
```bash
cd server && npm install
cd ../client && npm install
```

### Clear Cache (if issues)
```bash
# Server
cd server
rm -rf node_modules package-lock.json  # macOS/Linux
rmdir /s /q node_modules && del package-lock.json  # Windows
npm install

# Client (repeat same commands in client folder)
```

---

## Quick Fixes

### "Port already in use"
**Windows:**
```cmd
netstat -ano | findstr :5003
taskkill /PID <number> /F
```

**macOS/Linux:**
```bash
lsof -ti:5003 | xargs kill -9
```

### "npm not found"
- Reinstall Node.js
- Make sure "Add to PATH" is checked
- Restart computer

### "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## Project URLs

- **GitHub:** https://github.com/anv10/ingredients2recipe
- **Full Setup Guide:** See `SETUP_GUIDE.md` for Windows
- **Contributing:** See `CONTRIBUTING.md`

---

## Key Files

- `server/.env` - Configuration (optional)
- `start-windows.bat` - Windows launcher
- `start-unix.sh` - macOS/Linux launcher
- `SETUP_GUIDE.md` - Detailed Windows guide

---

## Need Help?

1. Check `SETUP_GUIDE.md` for detailed instructions
2. Check the Troubleshooting section in `README.md`
3. Open an issue on GitHub with:
   - Your operating system
   - Error message screenshot
   - Steps you followed

---

## Environment Variables (Optional)

All optional - app works without them:

```env
PORT=5003
MONGODB_URI=mongodb://localhost:27017/bitebuzz
SPOONACULAR_API_KEY=your_key_here
```

---

**Made with 💖 | Happy Cooking! 🍳**
