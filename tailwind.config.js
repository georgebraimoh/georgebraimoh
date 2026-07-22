/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FFFFFF',
        surface: '#F9FAFB',
        primary: '#111827',
        secondary: '#6B7280',
        accent: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
        },
        border: '#E5E7EB',
        success: '#059669',
        error: '#DC2626',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        'container': '1200px',
      },
      borderRadius: {
        'card': '16px',
        'badge': '9999px',
      },
    },
  },
  plugins: [],
}
