# George Braimoh — Portfolio

Production-ready personal portfolio website for a Frontend Developer applying to software engineering, React, and UI engineering roles.

**Live demo:** Deploy to Vercel or Netlify after setup.

---

## Overview

A minimalist, recruiter-friendly portfolio built with React 19 and Tailwind CSS. Designed for clarity, accessibility, performance, and maintainability — not visual gimmicks.

**Candidate:** George Braimoh — Frontend Developer, Abuja, Nigeria

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI components and state |
| Vite 6 | Dev server and production bundler |
| JavaScript | Application language (no TypeScript) |
| Tailwind CSS 3 | Utility-first styling |
| React Icons | Accessible icon components |

**Intentionally excluded:** Framer Motion, GSAP, Bootstrap, Material UI, ShadCN, and other animation/UI libraries.

---

## Features

- Sticky navigation with mobile hamburger menu
- Hero with CTAs, social links, and profile placeholder
- About, Projects, Skills, Experience, Education, Contact sections
- Featured project cards (Screenly, ChopSpots) with detailed breakdowns
- Additional placeholder projects
- Data-driven content from `src/data/`
- Reusable UI components (Button, Badge, Container, etc.)
- SEO meta tags, Open Graph, and Twitter cards
- WCAG 2.1 AA accessibility (skip link, semantic HTML, focus states, ARIA)
- Lazy-loaded project images
- Resume download at `/resume.pdf`

---

## Installation

```bash
git clone https://github.com/georgebraimoh/george-braimoh-portfolio.git
cd george-braimoh-portfolio
npm install
```

---

## Development

```bash
npm run dev
```

Opens at `http://localhost:5173` with hot module replacement.

---

## Build

```bash
npm run build
```

Output goes to `dist/` — static files ready for deployment.

Preview the production build locally:

```bash
npm run preview
```

---

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub
2. Import the project at [vercel.com](https://vercel.com)
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`

### Netlify

1. Connect your GitHub repo
2. Build command: `npm run build`
3. Publish directory: `dist`

---

## Lighthouse Goals

| Category | Target |
|----------|--------|
| Performance | ≥ 95 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | ≥ 95 |

Run Lighthouse in Chrome DevTools on the production build (`npm run preview`) for accurate scores.

---

## Folder Structure

```
src/
  assets/
    images/
    icons/
  components/
    ui/           # Container, Button, Badge, SectionHeading, SocialLinks
    layout/       # Navbar, Footer
    cards/        # ProjectCard, SkillCard, TimelineItem, ContactItem
  sections/
    Hero/
    About/
    Projects/
    Skills/
    Experience/
    Education/
    Contact/
  data/
    projects.js
    skills.js
    experience.js
    education.js
    socials.js
  hooks/
  styles/
    globals.css
  App.jsx
  main.jsx
public/
  resume.pdf
  favicon.svg
  images/
```

---

## Customization Guide

### Update personal info

Edit `src/data/socials.js` for name, links, email, and navigation.

### Update projects

Edit `src/data/projects.js` — add screenshots to `public/images/` and update URLs.

### Update skills & experience

Edit `src/data/skills.js` and `src/data/experience.js`.

### Replace resume

Replace `public/resume.pdf` with your actual CV PDF.

### Replace profile photo

Update the placeholder in `src/sections/Hero/Hero.jsx` with an `<img>` tag pointing to your photo in `src/assets/images/`.

### Update SEO

Edit meta tags in `index.html` and set your canonical URL.

### Colors & typography

Customize design tokens in `tailwind.config.js`.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## License

MIT — free to use and modify for your own portfolio.

---

Built by **George Braimoh** with React and Tailwind CSS.
