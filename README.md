# Production Frontend Developer Portfolio — George Braimoh

[![Build Status](https://img.shields.io/badge/Build-Passing-059669?style=flat-square)](https://github.com/georgebraimoh)
[![React 19](https://img.shields.io/badge/React-19.0.0-2563EB?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-38BDF8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.0.0-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![WCAG 2.1 AA](https://img.shields.io/badge/WCAG-2.1%20AA%20Compliant-059669?style=flat-square)](https://www.w3.org/WAI/standards-guidelines/wcag/)

> **A minimal, production-ready, job-aligned developer portfolio engineered for recruiters, hiring managers, and Applicant Tracking Systems (ATS).**

---

## 📌 Candidate Overview

* **Name**: George Braimoh
* **Role**: Frontend Developer
* **Location**: Abuja, Nigeria
* **Core Technologies**: React 19, JavaScript (ES6+), Tailwind CSS, Vite, REST APIs
* **Portfolio Website**: [https://georgebraimoh.dev](https://georgebraimoh.dev)
* **GitHub**: [https://github.com/georgebraimoh](https://github.com/georgebraimoh)
* **LinkedIn**: [https://linkedin.com/in/georgebraimoh](https://linkedin.com/in/georgebraimoh)

---

## 🚀 Key Features

* **High Performance**: Lightning-fast static asset loading built with Vite and zero runtime animation library bloat. Target Lighthouse scores **≥ 95** across all categories.
* **Data-Driven Component Architecture**: Clean separation of UI primitives and data. All content (projects, skills, timeline, social links) is dynamically mapped from decoupled data files in `src/data/`.
* **WCAG 2.1 AA Accessibility**: Built with semantic HTML5 tags (`<header>`, `<main>`, `<nav>`, `<section>`, `<footer>`), one single `<h1>`, visible focus states (`:focus-visible`), aria labels, keyboard navigation, and a skip-to-content link.
* **Responsive Layout System**: Border-first minimalist design system optimized for viewports from 320px mobile up to 4K displays.
* **Minimalist Design System**: Curated color palette (`#FFFFFF`, `#F9FAFB`, `#111827`, `#2563EB`), Inter font typography, subtle borders, and generous whitespace inspired by Vercel, Linear, and Stripe.

---

## 🛠️ Tech Stack

* **Framework**: [React 19](https://react.dev/)
* **Build Tool**: [Vite 6](https://vitejs.dev/)
* **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
* **Icons**: [React Icons (Feather & FontAwesome 6)](https://react-icons.github.io/react-icons/)
* **Deployment target**: [Vercel](https://vercel.com/) / [Netlify](https://netlify.com/)

---

## 📂 Folder Structure

```
george-braimoh-portfolio/
├── public/
│   ├── favicon.ico         # Custom SVG favicon
│   └── resume.pdf          # Downloadable PDF resume
├── src/
│   ├── components/
│   │   ├── cards/          # Contextual card primitives (ProjectCard, SkillCard, TimelineItem, ContactItem)
│   │   ├── layout/         # Top-level shell layouts (Navbar, Footer)
│   │   └── ui/             # Reusable UI primitives (Container, SectionHeading, Button, Badge, SocialLinks)
│   ├── data/               # Single-source-of-truth data files (projects, skills, experience, education, socials)
│   ├── sections/           # Modular page sections (Hero, About, Projects, Skills, Experience, Education, Contact)
│   ├── styles/             # Global CSS directives and focus utility rules (globals.css)
│   ├── App.jsx             # Root layout assembler with skip-to-content accessibility link
│   └── main.jsx            # React 19 entry point
├── index.html              # HTML5 template with SEO meta tags, Google Fonts, and Open Graph cards
├── package.json            # Dependencies and npm scripts manifest
├── postcss.config.js       # PostCSS plugin stack (tailwindcss, autoprefixer)
├── tailwind.config.js      # Color system tokens, typography scales, max-width containers
├── vite.config.js          # Vite build options & @ path aliasing
└── README.md               # Technical project documentation
```

---

## 💻 Local Development Setup

### Prerequisites
* Node.js version 18.0 or higher
* npm or yarn package manager

### 1. Clone Repository
```bash
git clone https://github.com/georgebraimoh/portfolio.git
cd portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Launch Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.

### 4. Create Production Build
```bash
npm run build
```
The optimized bundle will be compiled into the `dist/` directory.

### 5. Preview Production Build
```bash
npm run preview
```

---

## 🎯 Target Lighthouse Audit Goals

| Metric | Target Score |
|---|---|
| **Performance** | ≥ 95 |
| **Accessibility** | 100 |
| **Best Practices** | 100 |
| **SEO** | 100 |

---

## 📄 Customization & Data Maintenance

To modify portfolio content without editing component logic:
1. Edit **`src/data/projects.js`** to add or modify project case studies and live demo URLs.
2. Edit **`src/data/skills.js`** to update technical competencies.
3. Edit **`src/data/experience.js`** and **`src/data/education.js`** for timeline entries.
4. Replace **`public/resume.pdf`** with your latest CV file.

---

## 📄 License

MIT © [George Braimoh](https://github.com/georgebraimoh)
