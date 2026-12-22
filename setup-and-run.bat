@echo off
title Webplat Dashboard - Setup and Run
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo [ERROR] Node.js installed nathi.
  echo Node.js 18 LTS download karo: https://nodejs.org/en/download
  echo Install karya pachhi aa file pharithi chalavo.
  pause
  exit /b 1
)

echo Node version:
node -v
echo.

if not exist "node_modules" (
  echo Packages install thai rahya che, pehli vaar 2-5 minute lagshe...
  call npm install
  if errorlevel 1 (
    echo [ERROR] npm install fail thayu. Upar no error juo.
    pause
    exit /b 1
  )
)

echo.
echo Dashboard chalu thai rahyu che: http://localhost:4200
echo Band karva mate aa window ma Ctrl+C dabavo.
echo.
call npx ng serve --open
pause
