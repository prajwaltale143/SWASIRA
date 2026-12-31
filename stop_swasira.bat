@echo off
title Stop SWASIRA Servers
color 0C

echo =================================================================
echo   Stopping SWASIRA Server Processes (Ports 5000 and 5173)...
echo =================================================================
echo.

cd /d "%~dp0"
call node scripts\stop_servers.js

echo.
echo =================================================================
echo   [OK] SWASIRA has been safely stopped.
echo =================================================================
echo.
ping 127.0.0.1 -n 3 >nul
