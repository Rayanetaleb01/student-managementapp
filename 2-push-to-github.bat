@echo off
REM ========================================
REM GitHub Repository Setup & Push
REM ========================================

cls
color 0A
echo.
echo ========================================
echo   GITHUB UPLOAD - STEP 2: SETUP
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Git is not installed!
    echo.
    echo Please run "1-install-git.bat" first.
    echo.
    pause
    exit /b 1
)

echo ✅ Git is installed!
echo.
echo This script will:
echo  1. Create a GitHub repository
echo  2. Configure Git locally
echo  3. Upload all your files
echo.

REM Step 1: Create GitHub repo
echo Step 1: Create GitHub Repository
echo ===================================
echo.
echo Opening GitHub new repository page...
echo.
start https://github.com/new
echo.
echo In the browser:
echo.
echo  1. Enter repository name: student-management-app
echo  2. Select "Public" (recommended for portfolio)
echo  3. Click "Create repository"
echo  4. COPY the repository URL
echo.
set /p REPO_URL="Paste the GitHub repository URL here: "

if "%REPO_URL%"=="" (
    echo ERROR: No URL provided!
    pause
    exit /b 1
)

echo.
echo Repository URL: %REPO_URL%
echo.

REM Step 2: Configure Git
echo Step 2: Configure Git
echo ===================================
echo.
set /p GIT_NAME="Enter your name (for commits): "
set /p GIT_EMAIL="Enter your email (for commits): "

git config --global user.name "%GIT_NAME%"
git config --global user.email "%GIT_EMAIL%"

echo ✅ Git configured
echo.

REM Step 3: Initialize and commit
echo Step 3: Initialize Repository
echo ===================================
echo.
cd /d "%~dp0"

if exist .git (
    echo Repository already exists
    echo Updating...
    git add .
    git commit -m "Update: Push to GitHub"
) else (
    echo Initializing new repository...
    git init
    git add .
    git commit -m "Initial commit: Student management app with Next.js, React, PostgreSQL"
)

echo ✅ Repository initialized
echo.

REM Step 4: Add remote
echo Step 4: Adding Remote Repository
echo ===================================
echo.
git remote remove origin >nul 2>&1
git remote add origin "%REPO_URL%"
git branch -M main

echo ✅ Remote added
echo.

REM Step 5: Push
echo Step 5: Pushing to GitHub
echo ===================================
echo.
echo Pushing code to GitHub...
echo (You may be asked for authentication)
echo.

git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   ✅ SUCCESS! 
    echo ========================================
    echo.
    echo Your repository is now online!
    echo.
    echo Repository URL: %REPO_URL%
    echo.
    echo You can view it in your browser.
    echo.
) else (
    echo.
    echo ========================================
    echo   ⚠️ PUSH FAILED
    echo ========================================
    echo.
    echo This usually means authentication is needed.
    echo.
    echo Please create a Personal Access Token:
    echo.
    echo  1. Go to: https://github.com/settings/tokens
    echo  2. Click "Generate new token"
    echo  3. Select "repo" scope
    echo  4. Copy the token
    echo  5. When Git asks for password, paste the token
    echo.
)

echo.
pause
