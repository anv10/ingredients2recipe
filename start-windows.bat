@echo off
echo.
echo ========================================
echo    BiteBuzz - Recipe Discovery App
echo ========================================
echo.
echo Starting Backend and Frontend servers...
echo.
echo NOTE: This will open TWO command windows.
echo Keep both windows open while using the app.
echo.
echo Press any key to continue...
pause > nul

REM Start backend server in a new window
start cmd /k "cd server && echo Starting Backend Server... && npm run dev"

REM Wait a bit for backend to start
timeout /t 3 /nobreak > nul

REM Start frontend in a new window
start cmd /k "cd client && echo Starting Frontend... && npm start"

echo.
echo ========================================
echo Both servers are starting!
echo.
echo Backend:  http://localhost:5003
echo Frontend: http://localhost:3000
echo.
echo The app will open in your browser shortly.
echo ========================================
echo.
echo You can close THIS window, but keep the other two windows open.
echo.
pause
