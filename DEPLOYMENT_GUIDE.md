# Muzik - Complete Deployment Guide

## 🎯 Quick Start Summary

This guide will walk you through:
1. Setting up Git & GitHub
2. Pushing to GitHub
3. Deploying to Render

---

## 📋 Prerequisites

- Git installed on your computer
- GitHub account (free at github.com)
- Render account (free at render.com)

---

## 🔧 Step 1: Install Git (if not already installed)

### Windows:
1. Download from: https://git-scm.com/download/win
2. Run the installer and follow defaults
3. Restart your computer

### Verify Installation:
```bash
git --version
```

---

## 👤 Step 2: Configure Git (One-time setup)

Open Command Prompt or PowerShell and run:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Example:
```bash
git config --global user.name "Ashja"
git config --global user.email "ashja@example.com"
```

---

## 🌐 Step 3: Create GitHub Repository

### 3a. Create Repository on GitHub

1. Go to https://github.com/new
2. Fill in details:
   - **Repository name**: `Muzik`
   - **Description**: `Premium Audio Devices Showcase Website`
   - **Public** (so Render can access it)
3. Click "Create repository"
4. Copy the repository URL (should look like: `https://github.com/yourusername/Muzik.git`)

### 3b. Push Your Code to GitHub

Open Command Prompt in the Muzik folder (c:\Users\ashja\Desktop\Muzik):

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Muzik website"

# Rename branch to main
git branch -M main

# Add remote (replace yourusername with your GitHub username)
git remote add origin https://github.com/yourusername/Muzik.git

# Push to GitHub
git push -u origin main
```

**You'll be prompted to login with GitHub credentials.**

---

## ✅ Verify on GitHub

1. Go to https://github.com/yourusername/Muzik
2. You should see all your files (index.html, styles.css, script.js, etc.)

---

## 🚀 Step 4: Deploy to Render

### 4a. Create Render Account

1. Go to https://render.com
2. Click "Sign Up"
3. **Choose "Continue with GitHub"** (easiest)
4. Authorize Render to access your GitHub

### 4b. Deploy the Site

1. Once logged in, click **"New +"** button (top right)
2. Select **"Static Site"**
3. Select your **"Muzik"** repository
4. Fill in deployment settings:
   - **Name**: `muzik` (or custom name)
   - **Build Command**: Leave empty or `npm install`
   - **Publish directory**: `.` (dot)
5. Click **"Create Static Site"**

### 4c. Wait for Deployment

- Render will build and deploy your site (takes 1-2 minutes)
- You'll get a URL like: `https://muzik-xxxx.onrender.com`
- Your site is now LIVE! 🎉

---

## 📊 Update Your Site (Future Changes)

Whenever you make changes to your code:

```bash
# In your Muzik folder
git add .
git commit -m "Describe your changes"
git push
```

Render will automatically redeploy your site!

---

## 🌍 Custom Domain (Optional)

### Add a Custom Domain to Render

1. Go to your Render dashboard
2. Click your "muzik" site
3. Go to **Settings**
4. Scroll to **Custom Domain**
5. Enter your domain (e.g., muzik.com)
6. Follow DNS configuration instructions
7. Click **Add Custom Domain**

---

## 🆘 Troubleshooting

### Git push asks for password
- Use **GitHub Personal Access Token** instead:
  1. Go to https://github.com/settings/tokens
  2. Click "Generate new token"
  3. Select: repo, user
  4. Copy token
  5. Use token as password when prompted

### Site doesn't show after deployment
- Wait 2-3 minutes for Render to fully deploy
- Check build logs in Render dashboard
- Verify index.html is in root folder

### Can't find Render dashboard
- Log back in at render.com
- Go to "Dashboard" tab

---

## 📱 Test Your Live Site

1. Copy your Render URL (e.g., `https://muzik-xxxx.onrender.com`)
2. Share it with friends!
3. Test on mobile devices
4. Check all buttons and links work

---

## 🎉 You're Done!

Your Muzik website is now:
✅ On GitHub (version control)
✅ Deployed to Render (live on the internet)
✅ Automatically updated when you push changes

---

## 💡 Next Steps (Optional)

- Add more products
- Customize colors and fonts
- Add images
- Get a custom domain
- Add social media links
- Create admin/backend (future enhancement)

**Happy hosting! 🚀**
