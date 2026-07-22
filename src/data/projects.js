import ScreenlyImage from "../assets/images/screenly.JPG";
import ChopSpotsImage from "../assets/images/chopspots.JPG";


export const featuredProjects = [
  {
    id: 'screenly',
    title: 'Screenly',
    subtitle: 'Movie Discovery App',
    description: 'Real-time movie search & watchlist web app integrating the OMDb API with client-side state persistence.',
    problemSolved: 'Implemented debounced async data fetching to minimize API calls and built LocalStorage persistence for user watchlists.',
    keyFeatures: [
      'Debounced OMDb API search',
      'LocalStorage state persistence',
      'Genre filtering & modal details',
      '100% responsive fluid layout',
    ],
    techStack: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'OMDb API'],
    whatILearned: 'Mastered async state handling, debouncing logic, and persistent client-side state.',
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
    description: 'Pixel-perfect landing page crafted from a Figma design specification using React and Tailwind CSS.',
    problemSolved: 'Extracted Figma design tokens into modular, reusable React UI components with zero layout drift.',
    keyFeatures: [
      'Pixel-accurate Figma conversion',
      'Reusable UI component system',
      'Interactive menu tab switching',
      'WCAG 2.1 AA compliant contrast',
    ],
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Figma-to-Code'],
    whatILearned: 'Streamlined design-to-code workflows and fluid typography scales.',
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

export const additionalProjects = [
  {
    id: "currently-building",
    title: "More Engineering Projects Coming Soon",
    subtitle: "Currently Building",
    description:
      "I'm actively building production-ready web applications to strengthen my frontend engineering portfolio. New case studies with source code and live demos will be published here as they are completed.",
    techStack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "REST APIs",
    ],
    github: "https://github.com/georgebraimoh",
    liveDemo: "#",
    image: null,
    status: "In Progress",
  },
];
