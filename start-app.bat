@echo off
echo ========================================================
echo   Starting FinTrack Pro (MongoDB + Express + React Vite)
echo ========================================================

REM 1. Check if mongod is running
netstat -ano | findstr 27017 >nul
if %errorlevel% neq 0 (
    echo [*] Starting local MongoDB server on port 27017...
    start "MongoDB" "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" --dbpath "%~dp0server\data\db" --port 27017 --bind_ip 127.0.0.1
    timeout /t 3 /nobreak >nul
) else (
    echo [v] MongoDB is already running on port 27017
)

REM 2. Start Express Backend Server
echo [*] Starting Backend API Server on http://localhost:5000...
start "FinTrack Backend Server" cmd /k "cd /d "%~dp0" && node server/server.js"
timeout /t 2 /nobreak >nul

REM 3. Start Frontend Vite Server
echo [*] Starting Frontend Vite Server on http://localhost:5173...
start "FinTrack Frontend" cmd /k "cd /d "%~dp0" && npm run dev"

echo.
echo ========================================================
echo   FinTrack Pro is running!
echo   Frontend: http://localhost:5173
echo   Backend:  http://localhost:5000/api
echo   Demo Login: demo@fintrackpro.com / password123
echo ========================================================

