@echo off
setlocal
cd /d "%~dp0"

echo.
echo  SAHAARA SANGATI - local preview
echo  --------------------------------
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed.
  echo Install it from https://nodejs.org and run this file again.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies. This may take a few minutes...
  call npm.cmd install
  if errorlevel 1 (
    echo.
    echo Installation failed. Read the messages above.
    pause
    exit /b 1
  )
)

echo.
echo Starting the site at http://localhost:3000
echo Press Ctrl+C to stop the server.
echo.

start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 6; Start-Process 'http://localhost:3000'"
call npm.cmd run dev

pause
