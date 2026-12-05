import leenkitImg from '@/assets/images/leenkit.png';
import afrolifeImg from '@/assets/images/afrolife.png';
import screenlyImg from '@/assets/images/screenly.jpg';
import chopspotsImg from '@/assets/images/chopspots.jpg';

export const featuredProjects = [
  {
    id: 'leenkit',
    index: '01',
    title: 'LEENKIT',
    category: 'Digital Product · Social Discovery',
    year: '2026',
    summary:
      'A location-first social discovery platform for finding, hosting, and joining real-life hangouts and community meetups.',
    detail:
      'Built end-to-end with React 19, Vite, Tailwind CSS, Supabase Auth, PostgreSQL, and Supabase Realtime so people can explore nearby hangouts and host their own.',
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'Supabase Auth', 'PostgreSQL', 'Realtime'],
    github: 'https://github.com/georgebraimoh/Leenkit',
    liveDemo: 'https://leenkit.netlify.app',
    image: leenkitImg,
    imageAlt: 'LEENKIT cover visual showing Find your people, Find a Hangout',
    treatment: 'editorial-cream',
    featured: true,
  },
  {
    id: 'afrolife',
    index: '02',
    title: 'AfroLife',
    category: 'Music & Creative Tech · Interactive World',
    year: '2026',
    summary:
      'A persistent Afrobeats music-industry simulation game where you start in Lagos with ₦50,000, record and release tracks, play shows, and navigate an animated isometric night city.',
    detail:
      'Engineered with React, TypeScript, Tailwind CSS, Framer Motion, React Query, and Supabase, complete with chart updates, DSP earnings, seven playable cities, and an isometric city map.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Framer Motion', 'Isometric UI'],
    github: 'https://github.com/georgebraimoh/afrolife',
    liveDemo: 'https://www.afrolife.georgebraimoh.workers.dev',
    image: afrolifeImg,
    imageAlt: 'AfroLife Lagos isometric night city map and career creation screen',
    treatment: 'dark-stage',
    featured: true,
  },
  {
    id: 'screenly',
    index: '03',
    title: 'Screenly',
    category: 'Web Application · Media Discovery',
    year: '2025',
    summary:
      'Movie discovery web app featuring live search, client-side routing, detail views, and saved favorites via the OMDb API with Local Storage persistence.',
    detail:
      'Focused on responsive state management, dark spotlight framing, lazy loading, and reliable asynchronous API fetching.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'OMDb API', 'Local Storage'],
    github: 'https://github.com/georgebraimoh/screenly',
    liveDemo: 'https://screenly-opal.vercel.app/',
    image: screenlyImg,
    imageAlt: 'Screenly movie discovery spotlight interface showing Interstellar',
    treatment: 'cinema-offset',
    featured: true,
  },
  {
    id: 'chopspots',
    index: '04',
    title: 'ChopSpots',
    category: 'Design-to-Code · Brand Interface',
    year: '2025',
    summary:
      'Responsive food vendor discovery landing page translated directly from a Figma design using modular React components and Tailwind CSS.',
    detail:
      'Built to prioritize pixel accuracy, clear visual hierarchy, and reusable UI components across mobile and desktop viewports.',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Figma'],
    github: 'https://github.com/georgebraimoh/chopspots',
    liveDemo: null,
    statusLabel: 'Source Repository',
    image: chopspotsImg,
    imageAlt: 'ChopSpots food vendor discovery landing page interface',
    treatment: 'brutalist-split',
    featured: true,
  },
];
