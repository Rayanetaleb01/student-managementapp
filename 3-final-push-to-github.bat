@echo off
REM ========================================
REM Complete GitHub Upload (All Automated)
REM ========================================

setlocal enabledelayedexpansion
cls
color 0A

echo.
echo ========================================
echo   GITHUB UPLOAD - FINAL STEP
echo ========================================
echo.
echo Your project has been initialized locally!
echo.
echo Next: Upload to GitHub
echo.

REM Define Git path
set GIT="C:\Program Files\Git\cmd\git.exe"

REM Verify Git is installed
if not exist %GIT% (
    echo ERROR: Git not found!
    pause
    exit /b 1
)

echo ✅ Git is installed
echo.

REM Step 1: Get GitHub credentials
echo Step 1: GitHub Setup
echo ===================================
echo.
echo Opening GitHub in your browser...
echo.
start https://github.com/new
echo.
echo Create a new repository:
echo   Name: student-management-app
echo   Description: Student management app with Next.js
echo   Visibility: Public
echo.
echo Then COPY the repository URL from the green button
echo (It looks like: https://github.com/YOUR_USERNAME/student-management-app.git)
echo.
set /p REPO_URL="Paste the GitHub repository URL: "

if "!REPO_URL!"=="" (
    echo ERROR: Repository URL is required!
    pause
    exit /b 1
)

echo.
echo Repository: !REPO_URL!
echo.

REM Step 2: Add remote and push
echo Step 2: Pushing to GitHub
echo ===================================
echo.
echo Adding remote repository...
cd /d "%~dp0"

%GIT% remote add origin "!REPO_URL!"
%GIT% branch -M main

echo Pushing to GitHub...
echo (You may need to authenticate)
echo.

%GIT% push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   ✅ SUCCESS!
    echo ========================================
    echo.
    echo Your repository is now online!
    echo.
    echo 🔗 Repository URL: !REPO_URL!
    echo.
    echo You can view your project at:
    echo !REPO_URL!
    echo.
    echo Share this link with anyone to show your work!
    echo.
) else (
    echo.
    echo ⚠️ PUSH FAILED
    echo.
    echo This usually means GitHub authentication is needed.
    echo.
    echo Options:
    echo 1. Use a Personal Access Token
    echo    - Go to: https://github.com/settings/tokens
    echo    - Create a new token with "repo" scope
    echo    - When Git asks for password, paste the token
    echo.
    echo 2. Use SSH keys
    echo    - Setup SSH at: https://github.com/settings/keys
    echo.
)

echo.
pause
