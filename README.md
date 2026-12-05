# George Braimoh — Portfolio

Personal portfolio for **George Braimoh**, built with React 19, Vite, Tailwind CSS, GSAP, and Lenis.

**Repository:** `https://github.com/georgebraimoh/georgebraimoh`

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI components and application state |
| Vite 6 | Dev server and production bundler |
| JavaScript | Application language |
| Tailwind CSS 3 | Design tokens, layout, and responsive styling |
| GSAP + ScrollTrigger | Entrance and scroll choreography |
| Lenis | Smooth scrolling (respecting `prefers-reduced-motion`) |
| React Three Fiber / Three.js | Lazy-loaded 3D visual utilities |
| React Icons | Accessible SVG icons |

---

## Featured Projects

- **LEENKIT** — Location-first social discovery platform for real-life hangouts ([leenkit.netlify.app](https://leenkit.netlify.app))
- **AfroLife** — Persistent Afrobeats music-industry simulation game ([afrolife.georgebraimoh.workers.dev](https://www.afrolife.georgebraimoh.workers.dev))
- **Screenly** — Movie discovery app powered by the OMDb API ([screenly-opal.vercel.app](https://screenly-opal.vercel.app/))
- **ChopSpots** — Responsive food vendor discovery landing page built from Figma ([github.com/georgebraimoh/chopspots](https://github.com/georgebraimoh/chopspots))

---

## Local Development

```bash
git clone https://github.com/georgebraimoh/georgebraimoh.git
cd georgebraimoh
npm install
npm run dev
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint across `src/` |

---

## Structure

```text
src/
  assets/images/     # Portrait cutout and project visuals
  components/
    cards/           # ProjectCard, SkillCard, TimelineItem, ContactItem
    layout/          # Navbar, Footer
    ui/              # Container, SectionHeading, Button, Badge, SocialLinks
    visual/          # LiquidLogo, SmoothScrollProvider, LazyHeroStage, LazyShaderGradient, LiquidGlassCard
  data/              # projects, skills, experience, education, socials
  hooks/             # useVisualCapabilities
  lib/               # gsap helper
  sections/          # Hero, Practice, Projects, About, Skills, Experience, Education, Contact
  styles/            # globals.css
public/
  resume.pdf         # CV download
  favicon.svg
```
