@echo off
title SWASIRA: Health and Nutrition Platform
color 0B

echo =================================================================
echo   SWASIRA: Personalized Life-Stage Aware Health and Nutrition
echo =================================================================
echo.
echo [1/3] Preparing workspace and ensuring ports 5000 and 5173 are free...
cd /d "%~dp0"
call node scripts\stop_servers.js >nul 2>&1

echo [2/3] Scheduling browser launch (http://localhost:5173)...
start "" cmd /c "timeout /t 4 /nobreak >nul & start http://localhost:5173"

echo [3/3] Starting Backend (Port 5000) and Frontend (Port 5173)...
echo.
echo -----------------------------------------------------------------
echo   Backend API:   http://localhost:5000
echo   Frontend UI:   http://localhost:5173
echo   Health Check:  http://localhost:5000/api/health
echo.
echo   Press Ctrl + C or double-click "Stop SWASIRA" to stop servers.
echo -----------------------------------------------------------------
echo.

call npm run dev
