# Muzik - Premium Audio Devices Website

A modern, responsive website showcasing premium audio devices. Built with pure HTML, CSS, and JavaScript.

## Features

✨ **Modern Design** - Clean, gradient-based UI with smooth animations
🎵 **Product Showcase** - Display various audio devices with prices and descriptions
📱 **Responsive** - Works seamlessly on desktop, tablet, and mobile devices
⚡ **Fast & Lightweight** - Pure frontend, no dependencies
🎨 **Interactive** - Smooth scroll animations and hover effects

## 📋 Project Structure

```
Muzik/
├── index.html          # Main HTML file
├── styles.css          # Styling and animations
├── script.js           # JavaScript interactivity
├── package.json        # Project metadata
├── README.md          # This file
└── .gitignore         # Git ignore file
```

## 🚀 Getting Started

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/yourusername/Muzik.git
cd Muzik
```

2. Open in your browser:
   - Simply open `index.html` in your preferred web browser
   - Or use a local server:
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js with http-server
npx http-server
```

3. Visit `http://localhost:8000` in your browser

## 📦 Deployment

### Option 1: Deploy to Render (Recommended)

#### Step 1: Push to GitHub
1. Create a GitHub account if you don't have one (github.com)
2. Create a new repository named "Muzik"
3. Push your code:
```bash
git init
git add .
git commit -m "Initial commit: Muzik website"
git branch -M main
git remote add origin https://github.com/yourusername/Muzik.git
git push -u origin main
```

#### Step 2: Deploy to Render
1. Go to [render.com](https://render.com)
2. Sign up with GitHub (easier integration)
3. Click "New +" and select "Static Site"
4. Select your "Muzik" repository
5. Fill in the deployment details:
   - **Name**: muzik
   - **Build Command**: `npm install`
   - **Publish directory**: `.` (or leave empty)
6. Click "Create Static Site"
7. Your site will be live at: `https://muzik-xxx.onrender.com`

#### Step 3: Custom Domain (Optional)
1. In Render dashboard, go to your site
2. Settings → Custom Domain
3. Follow the instructions to add your domain

### Option 2: Deploy to Netlify

1. Visit [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "New site from Git"
4. Select your Muzik repository
5. Build settings:
   - Build command: `npm install`
   - Publish directory: `.`
6. Deploy!

### Option 3: Deploy to GitHub Pages

1. Go to your repository settings
2. Scroll to "GitHub Pages"
3. Select "main" branch as source
4. Your site will be live at: `https://yourusername.github.io/Muzik`

## 🌐 GitHub Setup - Detailed Steps

### First Time Setup:

```bash
# Navigate to your project folder
cd c:\Users\ashja\Desktop\Muzik

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Muzik audio devices website"

# Rename branch to main
git branch -M main

# Add remote repository (replace yourusername)
git remote add origin https://github.com/yourusername/Muzik.git

# Push to GitHub
git push -u origin main
```

### Subsequent Updates:

```bash
# Stage changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push
```

## 📝 Features Included

- **Hero Section** - Eye-catching landing area
- **Product Grid** - 6 different audio device categories
- **Features Section** - Why choose Muzik
- **Newsletter** - Email subscription form
- **Responsive Footer** - Social links and company info
- **Smooth Animations** - Scroll effects and transitions
- **Mobile Friendly** - Optimized for all devices

## 🎨 Customization

### Change Colors
Edit the gradient colors in `styles.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add/Remove Products
Edit `index.html` and duplicate/remove product cards in the products section

### Update Content
Simply edit the text in `index.html`

## 🔧 Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (No frameworks!)

## 📞 Support

For issues or questions:
1. Check GitHub Issues
2. Create a new issue with details
3. Include browser and device information

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a modern audio devices showcase website.

---

**Ready to go live?** Follow the deployment steps above to share your Muzik website with the world! 🚀
