# 🚀 Sanjeet Kumar - Portfolio Website

A modern, premium portfolio website with dark theme, glassmorphism effects, and smooth animations.

## ✨ Features

- **Premium Dark Theme** with cyan/purple gradient accents
- **Fully Responsive** - Works on Desktop, Tablet, and Mobile
- **Custom Cursor Animation** (Desktop only)
- **Typing Animation** - Showcases multiple roles
- **Glassmorphism Effects** - Modern UI design
- **Smooth Scroll & Animations** - ScrollReveal integration
- **6 Real Projects** - Directly from GitHub
- **Contact Form** - Ready to integrate with backend

## 📁 Project Structure

```
sanjeet_portfolio/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎨 Sections

1. **Home** - Hero section with intro and social links
2. **About** - Bio and background information
3. **Skills** - Technical skills showcase (Python, JavaScript, React, Node.js, MySQL, HTML, CSS, C++)
4. **Projects** - 6 featured projects from GitHub
5. **Contact** - Contact form
6. **Footer** - Copyright and back-to-top button

## 🔗 Live Links

- **LinkedIn**: [Sanjeet Kumar](https://www.linkedin.com/in/sanjeet-kumar-b102072bb/)
- **GitHub**: [Sanjeet8674](https://github.com/Sanjeet8674)
- **Email**: sanjeetkumar867496@gmail.com
- **Phone**: +91 8867964974

## 📌 Featured Projects

1. **Drug Research Platform** - Molecular visualization with Next.js & NVIDIA AI
2. **AI Product Search Engine** - Vector search with Python & AWS Lambda
3. **SafeDep Insights Dashboard** - Security insights with Next.js 16
4. **Multiple Disease Prediction** - ML model with SVM & Random Forest
5. **Handwritten Digit Recognition** - Deep learning with PyTorch
6. **Premium Health Dashboard** - React health tracking app

## 🚀 How to Use

### Option 1: Open Directly
1. Navigate to: `C:\Users\sanje\.gemini\antigravity\scratch\sanjeet_portfolio\`
2. Double-click `index.html`
3. Opens in your default browser

### Option 2: Use Live Server (Recommended for Development)
```bash
# If you have VS Code with Live Server extension
# Right-click on index.html → Open with Live Server
```

### Option 3: Command Line
```powershell
cd "C:\Users\sanje\.gemini\antigravity\scratch\sanjeet_portfolio"
start index.html
```

## 🖼️ Adding Your Profile Photo

**Current Status**: Using placeholder avatar with initials "SK"

**To add your real photo:**
1. Save your photo as `profile.jpg` in the portfolio folder
2. Update line 64 in `index.html`:
   ```html
   <!-- Change from: -->
   <img src="https://ui-avatars.com/api/..." alt="Sanjeet Kumar">
   
   <!-- To: -->
   <img src="profile.jpg" alt="Sanjeet Kumar">
   ```

**Photo Requirements:**
- Format: JPG, PNG, or WebP
- Size: At least 500x600 pixels
- Professional quality
- Good lighting and clear face

## 🎨 Customization

### Change Colors
Edit CSS variables in `styles.css` (lines 2-12):
```css
:root {
    --bg-color: #0a0a0f;              /* Main background */
    --second-bg-color: #12121a;       /* Alternate background */
    --text-color: #e4e4e7;            /* Text color */
    --main-color: #00d2d3;            /* Primary accent (cyan) */
    --accent-gradient: linear-gradient(135deg, #00d2d3 0%, #6c63ff 100%);
}
```

### Update Content
- **Bio**: Edit line 71 in `index.html`
- **Projects**: Edit lines 111-161 in `index.html`
- **Social Links**: Edit lines 47-50 in `index.html`
- **Skills**: Edit lines 83-109 in `index.html`

### Modify Animations
Edit `script.js`:
- **Typing Speed**: Line 73 (`typeSpeed: 100`)
- **Typing Roles**: Line 72 (`strings: [...]`)
- **Scroll Reveal**: Lines 58-67

## 📱 Responsive Breakpoints

- **Desktop**: > 991px (3 columns for projects)
- **Tablet**: 768px - 991px (2 columns for projects)
- **Mobile**: < 768px (2 columns for projects)
- **Small Mobile**: < 450px (1 column for projects)

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with variables, grid, flexbox
- **JavaScript (ES6+)** - Interactive features
- **External Libraries**:
  - [Font Awesome 6.4.0](https://fontawesome.com/) - Icons
  - [Google Fonts (Outfit)](https://fonts.google.com/) - Typography
  - [Typed.js 2.1.0](https://github.com/mattboldt/typed.js/) - Typing animation
  - [ScrollReveal](https://scrollrevealjs.org/) - Scroll animations

## 🌐 Browser Support

- ✅ Chrome (Recommended)
- ✅ Firefox
- ✅ Edge
- ✅ Safari
- ⚠️ IE11 (Limited support)

## 📝 To-Do / Future Enhancements

- [ ] Add real profile photo
- [ ] Integrate contact form with backend (EmailJS, Formspree, or custom API)
- [ ] Add blog section
- [ ] Add resume download button
- [ ] Add dark/light theme toggle
- [ ] Add project screenshots/demos
- [ ] Add testimonials section
- [ ] Add certifications section
- [ ] Deploy to GitHub Pages / Netlify / Vercel

## 🚀 Deployment Options

### GitHub Pages (Free)
```bash
# 1. Create a new repo on GitHub
# 2. Initialize git in portfolio folder
cd "C:\Users\sanje\.gemini\antigravity\scratch\sanjeet_portfolio"
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/Sanjeet8674/portfolio.git
git push -u origin main

# 3. Go to repo Settings → Pages → Source: main branch
# Your site will be live at: https://sanjeet8674.github.io/portfolio/
```

### Netlify (Free)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the portfolio folder
3. Done! Live in seconds

### Vercel (Free)
1. Go to [vercel.com](https://vercel.com)
2. Import from GitHub or upload folder
3. Deploy!

## 📧 Contact

- **Email**: sanjeetkumar867496@gmail.com
- **LinkedIn**: [linkedin.com/in/sanjeet-kumar-b102072bb](https://www.linkedin.com/in/sanjeet-kumar-b102072bb/)
- **GitHub**: [github.com/Sanjeet8674](https://github.com/Sanjeet8674)
- **Phone**: +91 8867964974

## 📄 License

This portfolio is free to use and modify for personal purposes.

---

**Made with ❤️ by Sanjeet Kumar**  
*Final Year CSE Student | Kalasalingam Academy of Research and Education*
