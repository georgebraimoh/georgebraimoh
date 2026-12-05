/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#FFFFFF',
        surface: '#F9FAFB',
        primary: '#111827',
        secondary: '#6B7280',
        accent: '#2563EB',
        'accent-hover': '#1D4ED8',
        border: '#E5E7EB',
        success: '#059669',
        error: '#DC2626',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1120px',
      },
      borderRadius: {
        card: '12px',
        'card-lg': '16px',
        'card-xl': '20px',
      },
      fontSize: {
        hero: ['clamp(2.75rem,6vw,4.5rem)', { lineHeight: '1.05', fontWeight: '800', letterSpacing: '-0.03em' }],
        'section-title': ['clamp(1.5rem,2.5vw,2rem)', { lineHeight: '1.15', fontWeight: '700', letterSpacing: '-0.02em' }],
        'card-title': ['1.125rem', { lineHeight: '1.3', fontWeight: '600' }],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(0,0,0,0.04)',
        card: '0 0 0 1px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
};
