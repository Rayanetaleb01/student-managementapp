@echo off
REM Script to install Git and setup the project
REM Run this file to automatically setup Git and npm

echo.
echo ======================================
echo Student Management App - Setup
echo ======================================
echo.

echo [1/3] Checking npm...
powershell -ExecutionPolicy Bypass -Command "npm --version" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ npm is installed
) else (
    echo ❌ npm is not installed
    echo Please install Node.js from: https://nodejs.org
    pause
    exit /b 1
)

echo.
echo [2/3] Installing npm dependencies...
echo This may take a few minutes...
echo.
powershell -ExecutionPolicy Bypass -Command "npm install"

if %errorlevel% equ 0 (
    echo.
    echo ✅ Dependencies installed!
) else (
    echo ❌ npm install failed
    pause
    exit /b 1
)

echo.
echo [3/3] Ready for Git setup...
echo.
echo Next steps:
echo 1. Install Git from: https://git-scm.com/download/win
echo 2. Restart your computer or terminal
echo 3. Run: powershell -ExecutionPolicy Bypass -File setup-git.ps1
echo.
pause
