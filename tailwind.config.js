/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pastel: {
          purple: '#CDB4DB',
          pink: '#FFC8DD',
          lavender: '#E5D4FF',
          white: '#FFF9FC',
          gray: '#6B7280',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl2: '20px',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(205, 180, 219, 0.25)',
        'glass-lg': '0 16px 48px 0 rgba(205, 180, 219, 0.35)',
        soft: '0 4px 20px 0 rgba(107, 114, 128, 0.08)',
        glow: '0 0 40px 0 rgba(255, 200, 221, 0.45)',
      },
      backgroundImage: {
        'pastel-gradient': 'linear-gradient(135deg, #CDB4DB 0%, #FFC8DD 100%)',
        'lavender-gradient': 'linear-gradient(135deg, #E5D4FF 0%, #FFC8DD 100%)',
        'soft-gradient': 'linear-gradient(135deg, #FFF9FC 0%, #E5D4FF 100%)',
      },
      keyframes: {
        'blob-float': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'blob-float': 'blob-float 18s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'spin-slow': 'spin-slow 1.2s linear infinite',
        'fade-in': 'fade-in 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
};
