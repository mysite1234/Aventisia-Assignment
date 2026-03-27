/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#1a1b3a',
          800: '#1e2048',
          700: '#252760',
        },
        brand: {
          primary: '#4F46E5',   // new primary
          secondary: '#1E1B4B', 
          purple: '#6c63ff',
          violet: '#5b52e8',
        },
        surface: {
          DEFAULT: '#ffffff',
          muted: '#f8f9fc',
          border: '#e8eaf0',
        },
        text: {
          primary: '#1a1b3a',
          secondary: '#6b7280',
          muted: '#9ca3af',
        },
      },
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 20px rgba(108,99,255,0.12), 0 1px 4px rgba(0,0,0,0.06)',
        sidebar: '2px 0 20px rgba(0,0,0,0.12)',
      },
      animation: {
        'fade-up': 'fadeUp 0.4s ease forwards',
        'fade-in': 'fadeIn 0.3s ease forwards',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};