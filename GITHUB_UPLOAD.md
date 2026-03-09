# 🚀 Upload to GitHub - Complete Guide

## ⚡ Quick Start (2 Options)

### Option 1: Automated Setup (Easier) ✅ RECOMMENDED

Just run these scripts in order:

1. **Double-click:** `1-install-git.bat`
   - Opens Git installer
   - Install and restart your computer

2. **Double-click:** `2-push-to-github.bat`
   - Creates GitHub repo
   - Configures Git
   - Uploads your code

---

## 📋 Manual Setup (If Automated Doesn't Work)

### Step 1: Install Git

1. Download Git: https://git-scm.com/download/win
2. Run the installer
3. Accept all default settings
4. Restart your computer (or terminal)

**Verify:** Open terminal and type `git --version` (should show a version)

---

### Step 2: Create GitHub Repository

1. Go to: https://github.com/new
2. Enter these details:
   ```
   Repository name: student-management-app
   Description: Student management app built with Next.js
   Visibility: Public (for portfolio) or Private
   ```
3. Click **Create repository**
4. **Copy the repository URL** (looks like: `https://github.com/YOUR_USERNAME/student-management-app.git`)

---

### Step 3: Configure Git Locally

Open **PowerShell** and run:

```powershell
cd "c:\Users\Rayane\OneDrive\Desktop\stydent manage"

# Set your Git identity
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

### Step 4: Initialize Repository

Still in PowerShell, run:

```powershell
# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Student management app with Next.js, React, PostgreSQL"
```

---

### Step 5: Connect to GitHub

Replace `YOUR_URL_HERE` with your GitHub URL from Step 2:

```powershell
# Add remote repository
git remote add origin YOUR_URL_HERE

# Rename branch to main (GitHub default)
git branch -M main

# Push to GitHub
git push -u origin main
```

When asked for authentication, enter your GitHub username and password (or Personal Access Token).

---

## 🔐 Authentication Issues?

If you get authentication errors, use a **Personal Access Token** instead of password:

1. Go to: https://github.com/settings/tokens
2. Click **Generate new token** (classic)
3. Select **repo** scope
4. Copy the token
5. When Git asks for password, paste the token

---

## ✅ After Upload

Your repository will contain:

```
student-management-app/
├── pages/              # Next.js pages & API routes
├── components/         # React components
├── lib/               # Utilities (auth, validation, etc.)
├── styles/            # CSS files
├── prisma/            # Database schema
├── public/            # Static files
├── package.json       # Dependencies
├── README.md          # Documentation
├── QUICKSTART.md      # Quick start guide
├── API_DOCUMENTATION.md
├── CUSTOMIZATION.md
├── DEPLOYMENT.md
├── .gitignore         # Files to ignore
├── .env.example       # Environment template
└── (all other files)
```

---

## 🔄 Future Updates

After the first upload, to push new changes:

```powershell
cd "your-project-folder"

git add .
git commit -m "Your message here"
git push
```

---

## 📚 Useful Git Commands

```bash
# Check status
git status

# See commit history
git log

# Create a new branch
git checkout -b feature/your-feature

# Push a specific branch
git push origin feature/your-feature

# Pull latest changes
git pull

# Undo last commit (keep changes)
git reset --soft HEAD~1

# See what changed
git diff
```

---

## 🆘 Troubleshooting

### "git is not recognized"
- Git is not installed or not in PATH
- **Fix:** Restart your computer after installing Git

### "Authentication failed"
- Wrong username/password
- **Fix:** Use Personal Access Token instead

### "Repository already exists"
- Git repo already initialized
- **Fix:** Delete `.git` folder and start over, or use `git push` to update

### "permission denied (publickey)"
- SSH key issue
- **Fix:** Use HTTPS instead of SSH URL

---

## 🎯 Next Steps

1. ✅ Run the automated scripts
2. ✅ Your code is now on GitHub!
3. ✅ Share the GitHub URL with others
4. ✅ Continue developing and pushing changes
5. ✅ Deploy from GitHub to Vercel (see DEPLOYMENT.md)

---

**You're ready! Start with either option above.** 🚀
