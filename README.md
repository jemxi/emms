# 🚀 Modern Portfolio Website

A production-ready, fully responsive personal portfolio website built with React.js, Tailwind CSS, and Framer Motion. Features a modern, clean design with smooth animations and a professional aesthetic.

## ✨ Features

- **Modern Design System**: Royal Blue/Electric Blue color scheme with glassmorphism effects
- **Fully Responsive**: Mobile-first design that works seamlessly on all devices
- **Smooth Animations**: Powered by Framer Motion with scroll-triggered effects
- **Optimized Performance**: Fast loading times and smooth interactions
- **SEO Friendly**: Semantic HTML and proper meta tags
- **Accessible**: WCAG compliant with proper ARIA labels

## 🛠️ Tech Stack

- **React.js** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **Vite** - Build tool and dev server

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx          # Navigation component with mobile menu
│   │   │   └── Footer.jsx          # Footer with social links
│   │   └── sections/
│   │       ├── Hero.jsx            # Landing section with CTA
│   │       ├── About.jsx           # Bio and tech stack
│   │       ├── Skills.jsx          # Categorized skills with progress bars
│   │       ├── Experience.jsx      # Vertical timeline with work history
│   │       ├── Projects.jsx        # Filterable project showcase
│   │       ├── Certificates.jsx    # Credential cards
│   │       └── Contact.jsx         # Contact form and info
│   ├── data/
│   │   ├── skills.js               # Skills data
│   │   ├── experience.js           # Experience/timeline data
│   │   ├── projects.js             # Project portfolio data
│   │   └── certificates.js         # Certifications data
│   ├── App.jsx                     # Main app component
│   ├── main.jsx                    # App entry point
│   └── index.css                   # Global styles and Tailwind
├── index.html                      # HTML template
├── package.json                    # Dependencies
├── tailwind.config.js              # Tailwind configuration
├── postcss.config.js               # PostCSS configuration
└── vite.config.js                  # Vite configuration
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**

2. **Install dependencies**
```bash
cd portfolio
npm install
```

3. **Start development server**
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

4. **Build for production**
```bash
npm run build
```

The optimized build will be in the `dist/` folder.

5. **Preview production build**
```bash
npm run preview
```

## 🎨 Customization Guide

### 1. Personal Information

Update your personal details in the components:

**Hero Section** (`src/components/sections/Hero.jsx`):
- Name, role, and tagline
- CTA button links
- Social media URLs

**About Section** (`src/components/sections/About.jsx`):
- Bio text
- Personal stats
- Profile image/avatar

**Contact Section** (`src/components/sections/Contact.jsx`):
- Email, phone, location
- Social media links
- Form submission handling

### 2. Content Data

Update the data files in `src/data/`:

**Skills** (`skills.js`):
```javascript
{
  category: "Frontend Development",
  skills: [
    { name: "React.js", icon: FaReact, level: 95, color: "#61DAFB" },
    // Add your skills...
  ]
}
```

**Experience** (`experience.js`):
```javascript
{
  role: "Your Role",
  company: "Company Name",
  type: "Internship/Project/Volunteer",
  startDate: "Month Year",
  endDate: "Month Year",
  description: ["Achievement 1", "Achievement 2"],
  technologies: ["Tech1", "Tech2"]
}
```

**Projects** (`projects.js`):
```javascript
{
  title: "Project Name",
  description: "Project description",
  image: "image-url",
  technologies: ["Tech1", "Tech2"],
  github: "github-url",
  demo: "demo-url",
  featured: true,
  category: "Web App"
}
```

**Certificates** (`certificates.js`):
```javascript
{
  title: "Certification Name",
  issuer: "Issuing Organization",
  issueDate: "Month Year",
  credentialId: "ID",
  credentialUrl: "verification-url",
  skills: ["Skill1", "Skill2"]
}
```

### 3. Colors & Branding

Update Tailwind config (`tailwind.config.js`):

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your color palette
      }
    }
  }
}
```

Update global styles (`src/index.css`) for custom effects.

### 4. Fonts

Change fonts in `index.html` and `tailwind.config.js`:

```html
<!-- In index.html -->
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

```javascript
// In tailwind.config.js
fontFamily: {
  sans: ['Your Font', 'sans-serif'],
}
```

### 5. Images

Replace placeholder images in:
- Project cards (`src/data/projects.js`)
- Certificate logos (`src/data/certificates.js`)
- Any custom images you want to add

Use services like:
- [Unsplash](https://unsplash.com) - Free high-quality images
- [Pexels](https://pexels.com) - Free stock photos
- Your own screenshots/designs

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎭 Animation Variants

The site uses consistent Framer Motion variants:

- **Fade In**: Elements fade in on scroll
- **Slide Up**: Elements slide up from below
- **Stagger Children**: Sequential animation of child elements
- **Hover Effects**: Scale and translate on hover

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with default settings

### Netlify

1. Push your code to GitHub
2. Create new site from Git in Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

### GitHub Pages

1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json:
```json
"homepage": "https://yourusername.github.io",
"scripts": {
  "deploy": "vite build && gh-pages -d dist"
}
```
3. Run: `npm run deploy`

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Contact

For questions or feedback, reach out through the contact form on the website.

---

**Built with ❤️ using React, Tailwind CSS, and Framer Motion**
