import LeenkitImage from "../assets/images/leenkit.png";
import ScreenlyImage from "../assets/images/screenly.JPG";
import ChopSpotsImage from "../assets/images/chopspots.JPG";

export const featuredProjects = [
  {
    id: 'leenkit',
    title: 'Leenkit',
    subtitle: 'Real Life Hangouts & Social Discovery Platform',
    description: 'A location based platform that helps people find, host, and join in-person hangouts and community activities.',
    problemSolved: 'Handled user authentication, database design, and real time event updates using Supabase with an intuitive, mobile friendly React interface.',
    keyFeatures: [
      'Supabase user authentication and profile setup',
      'Location and category based hangout discovery',
      'Real time attendance and interactive community feed',
      'Responsive mobile first layout with Tailwind CSS',
    ],
    techStack: ['React 19', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    whatILearned: 'Gained hands on experience integrating Supabase backend services, managing relational data, and handling auth states in React.',
    liveDemo: 'https://leenkit.netlify.app',
    github: 'https://github.com/georgebraimoh/leenkit',
    image: LeenkitImage,
    metrics: [
      { label: 'Backend', value: 'Supabase' },
      { label: 'Realtime', value: 'Live Feed' },
      { label: 'Deployment', value: 'Netlify' },
    ]
  },
  {
    id: 'screenly',
    title: 'Screenly',
    subtitle: 'Movie Search & Watchlist App',
    description: 'A clean movie discovery web app that lets users search titles, inspect movie details, and save films to a personal watchlist.',
    problemSolved: 'Implemented debounced search to avoid rate limits on the OMDb API and preserved user watchlists in browser storage across sessions.',
    keyFeatures: [
      'Fast debounced movie search via OMDb API',
      'LocalStorage persistence for saved watchlists',
      'Detailed modal view with ratings and cast information',
      'Clean responsive layout across mobile and desktop',
    ],
    techStack: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'OMDb API'],
    whatILearned: 'Mastered asynchronous data fetching, debounce techniques, and reliable client side state persistence.',
    liveDemo: 'https://screenly-opal.vercel.app/',
    github: 'https://github.com/georgebraimoh/screenly',
    image: ScreenlyImage,
    metrics: [
      { label: 'Lighthouse', value: '98/100' },
      { label: 'Responsive', value: '320px +' },
      { label: 'API Latency', value: '<200ms' },
    ]
  },
  {
    id: 'chopspots',
    title: 'ChopSpots',
    subtitle: 'Food Delivery Landing Page',
    description: 'A pixel accurate food delivery landing page built directly from a Figma design specification.',
    problemSolved: 'Turned visual design tokens and grid specifications from Figma into reusable React components with zero layout drift.',
    keyFeatures: [
      'Pixel accurate Figma to code conversion',
      'Modular, reusable component structure',
      'Interactive menu category filtering tabs',
      'Accessible contrast and keyboard navigation',
    ],
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Figma'],
    whatILearned: 'Refined my design to code workflow and learned to structure reusable UI systems that stay true to the original mockups.',
    liveDemo: 'https://chopspots-v3h8.vercel.app/',
    github: 'https://github.com/georgebraimoh/chopspots',
    image: ChopSpotsImage,
    metrics: [
      { label: 'Figma Match', value: '100%' },
      { label: 'Accessibility', value: '100/100' },
      { label: 'Bundle', value: '<45KB' },
    ]
  }
];
