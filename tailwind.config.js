/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Design tokens — cinematic palette
        brand: {
          50:  '#fff8e7',
          100: '#ffedb8',
          200: '#ffe08a',
          300: '#ffd35c',
          400: '#ffc72e',
          500: '#f5a623', // primary gold
          600: '#d4891a',
          700: '#a86a10',
          800: '#7c4c08',
          900: '#502f02',
        },
        surface: {
          950: '#0a0a0f',
          900: '#111118',
          800: '#1a1a24',
          700: '#242432',
          600: '#2e2e40',
          500: '#3a3a50',
        },
        neutral: {
          50:  '#f8f8fc',
          100: '#ededf5',
          200: '#d8d8e8',
          300: '#b8b8cc',
          400: '#9090a8',
          500: '#6a6a80',
          600: '#505060',
          700: '#3a3a48',
          800: '#252530',
          900: '#141420',
        },
        success: '#22c55e',
        warning: '#f59e0b',
        error:   '#ef4444',
        info:    '#3b82f6',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      aspectRatio: {
        poster: '2 / 3',
      },
      boxShadow: {
        card:  '0 4px 24px rgba(0,0,0,0.4)',
        glow:  '0 0 20px rgba(245,166,35,0.35)',
        'glow-sm': '0 0 10px rgba(245,166,35,0.25)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-overlay':    'linear-gradient(to right, rgba(10,10,15,0.95) 35%, rgba(10,10,15,0.6) 65%, transparent 100%)',
        'card-overlay':    'linear-gradient(to top, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0.4) 60%, transparent 100%)',
      },
      transitionTimingFunction: {
        'bounce-in': 'cubic-bezier(0.68,-0.55,0.265,1.55)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(20px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-in':        'fade-in 0.3s ease-out',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
        shimmer:          'shimmer 1.5s infinite linear',
      },
    },
  },
  plugins: [],
}
