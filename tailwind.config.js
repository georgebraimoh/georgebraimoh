/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#F4F1EA',
        surface: '#FAF8F4',
        primary: '#0D0E12',
        secondary: '#525560',
        border: '#DCD6C8',
        ink: {
          DEFAULT: '#0D0E12',
          surface: '#151821',
          muted: '#9CA3AF',
          border: '#262A36',
        },
        paper: {
          DEFAULT: '#F4F1EA',
          light: '#FAF8F4',
          border: '#DCD6C8',
        },
        accent: '#2563EB',
        'accent-hover': '#1D4ED8',
        cobalt: {
          DEFAULT: '#2563EB',
          bright: '#3B82F6',
          deep: '#1D4ED8',
        },
        vermilion: {
          DEFAULT: '#FF4A2A',
          soft: '#FF6B4E',
        },
        success: '#10B981',
        error: '#DC2626',
      },
      fontFamily: {
        display: ['Syne', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        container: '1280px',
      },
      borderRadius: {
        card: '8px',
        'card-lg': '14px',
        'card-xl': '20px',
      },
      fontSize: {
        hero: ['clamp(2.1rem,5.2vw,5.25rem)', { lineHeight: '0.94', fontWeight: '800', letterSpacing: '-0.035em' }],
        'section-title': ['clamp(1.75rem,3.8vw,3.25rem)', { lineHeight: '1.04', fontWeight: '800', letterSpacing: '-0.03em' }],
        'card-title': ['1.25rem', { lineHeight: '1.2', fontWeight: '700' }],
      },
      boxShadow: {
        soft: '0 2px 10px rgba(13, 14, 18, 0.06)',
        card: '0 0 0 1px rgba(13, 14, 18, 0.08)',
        brutal: '6px 6px 0 0 #0D0E12',
        'brutal-accent': '6px 6px 0 0 #2563EB',
      },
    },
  },
  plugins: [],
};
