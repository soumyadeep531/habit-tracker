# 🚀 How to Upload to GitHub

Follow these steps to upload your Habit Tracker to GitHub:

## Step 1: Create a GitHub Repository

1. Go to [github.com](https://github.com) and log in
2. Click the **+** icon (top right) → **New repository**
3. Fill in:
   - **Repository name**: `habit-tracker` (or your preferred name)
   - **Description**: "Ultimate Habit Tracker with NO MERCY streak system"
   - **Visibility**: Public (or Private if you prefer)
   - ⚠️ **DO NOT** check "Initialize with README" (we already have one)
4. Click **Create repository**

## Step 2: Initialize Git (First Time Only)

Open terminal in your project folder and run:

```bash
# Navigate to your project
cd "C:\Users\SUSMITA\OneDrive\Desktop\habit maker"

# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Ultimate Habit Tracker"
```

## Step 3: Connect to GitHub

Copy the commands from GitHub (they'll look like this):

```bash
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/habit-tracker.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

## Step 4: Verify Upload

1. Refresh your GitHub repository page
2. You should see all your files uploaded! ✅

---

## 📋 What Gets Uploaded

✅ **Included:**
- All source code (`src/`, `backend/src/`)
- Configuration files (`package.json`, `vite.config.js`, etc.)
- README.md and documentation
- `.env.example` files (for others to reference)

❌ **Excluded (via .gitignore):**
- `node_modules/` (too large, others will run `npm install`)
- `.env` files (contains secrets, never upload!)
- `dist/` build folders
- Log files

---

## 🔄 Future Updates

After initial upload, to push changes:

```bash
# Check what changed
git status

# Add changes
git add .

# Commit with message
git commit -m "Update: describe your changes"

# Push to GitHub
git push
```

---

## ⚠️ Important Security Notes

**NEVER upload:**
- `.env` files (contains API keys and secrets)
- `node_modules/` (too large)
- Personal data or passwords

**Always:**
- Use `.env.example` files (without real values)
- Keep `.gitignore` updated
- Review files before committing

---

## 🎯 Quick Commands Reference

```bash
# Check status
git status

# Add all files
git add .

# Commit changes
git commit -m "Your message"

# Push to GitHub
git push

# Pull latest changes
git pull

# View commit history
git log --oneline
```

---

## 🐛 Troubleshooting

**"fatal: not a git repository"**
- Run `git init` first

**"remote origin already exists"**
- Run `git remote remove origin` then add again

**"Permission denied"**
- Set up SSH keys or use HTTPS with personal access token

**"Large files rejected"**
- Check `.gitignore` includes `node_modules/`
- Run `git rm -r --cached node_modules`

---

## ✅ Checklist Before Uploading

- [ ] `.env` files are in `.gitignore`
- [ ] `node_modules/` is in `.gitignore`
- [ ] README.md is complete
- [ ] `.env.example` files are created
- [ ] All secrets are removed from code
- [ ] Project runs locally without errors

---

**Your project is ready for GitHub!** 🎉

After uploading, share your repository link with others!
