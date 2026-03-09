# Script to setup Git for the project
# Run with: powershell -ExecutionPolicy Bypass -File setup-git.ps1

Write-Host "======================================"
Write-Host "Student Management App - Git Setup"
Write-Host "======================================"
Write-Host ""

# Step 1: Check if Git is installed
Write-Host "[1/4] Checking if Git is installed..."
try {
    $gitVersion = & git --version 2>&1
    Write-Host "✅ Git found: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Git is not installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Git from: https://git-scm.com/download/win"
    Write-Host "Then run this script again."
    Write-Host ""
    exit 1
}

Write-Host ""

# Step 2: Configure Git
Write-Host "[2/4] Configuring Git..."
$name = Read-Host "Enter your name (for Git commits)"
$email = Read-Host "Enter your email (for Git commits)"

& git config --global user.name "$name"
& git config --global user.email "$email"
Write-Host "✅ Git configured" -ForegroundColor Green

Write-Host ""

# Step 3: Initialize repository
Write-Host "[3/4] Initializing Git repository..."
& git init
& git add .
& git commit -m "Initial commit: Student management app with Next.js, React, PostgreSQL"
Write-Host "✅ Repository initialized" -ForegroundColor Green

Write-Host ""

# Step 4: Add remote
Write-Host "[4/4] Adding remote repository..."
Write-Host ""
Write-Host "You need a GitHub repository!"
Write-Host "Create one at: https://github.com/new"
Write-Host ""
$repoUrl = Read-Host "Enter your GitHub repository URL (e.g., https://github.com/username/repo.git)"

if ([string]::IsNullOrEmpty($repoUrl)) {
    Write-Host "❌ No URL provided. Skipping..." -ForegroundColor Yellow
} else {
    & git remote add origin "$repoUrl"
    & git branch -M main
    
    Write-Host ""
    Write-Host "Ready to push! Run this command:"
    Write-Host "git push -u origin main" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "======================================"
Write-Host "Setup Complete!"
Write-Host "======================================"
