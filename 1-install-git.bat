@echo off
REM ========================================
REM Install Git and Push to GitHub
REM ========================================

cls
color 0A
echo.
echo ========================================
echo   GITHUB UPLOAD - AUTOMATED SETUP
echo ========================================
echo.

echo Step 1: Opening Git installer download...
echo.
echo Git will be downloaded from official source.
echo Please install it with default settings (IMPORTANT!)
echo.
pause
start https://git-scm.com/download/win

echo.
echo Waiting for Git installation to complete...
echo Please close this window when Git is installed.
echo Then run this script again.
echo.
pause
