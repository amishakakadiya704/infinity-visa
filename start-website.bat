@echo off
title N.V VISA International - website
cd /d "%~dp0"
echo Starting the website and the API. Keep this window open. Press Ctrl+C to stop.
start "" /min cmd /c "timeout /t 8 >nul & start http://localhost:5174"
call npm run dev
pause
