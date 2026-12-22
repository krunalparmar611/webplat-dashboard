@echo off
title Webplat Dashboard
cd /d "%~dp0"

rem --- Node.js is installed in D:\node : find node.exe there ---
set "NODEDIR="
if exist "D:\node\node.exe" set "NODEDIR=D:\node"
if not defined NODEDIR for /f "delims=" %%F in ('dir /s /b "D:\node\node.exe" 2^>nul') do if not defined NODEDIR set "NODEDIR=%%~dpF"
if not defined NODEDIR (
  echo [ERROR] D:\node ma node.exe malyo nahi.
  pause
  exit /b 1
)
set "PATH=%NODEDIR%;%APPDATA%\npm;%PATH%"

echo Node folder: %NODEDIR%
echo Node version:
call node -v
echo npm version:
call npm -v
echo.

if not exist "node_modules\@angular\cli" (
  echo Packages install thai rahya che, pehli vaar 2-5 minute lagshe...
  call npm install
  if errorlevel 1 (
    echo.
    echo [ERROR] npm install fail thayu. Aa window no screenshot moklo.
    pause
    exit /b 1
  )
)

echo.
echo Server chalu thai rahyu che. "Compiled successfully" pachhi browser khulshe: http://localhost:4200
echo Aa window CHALU rakho. Band karva mate Ctrl+C dabavo.
echo.
call npx ng serve --open
pause
