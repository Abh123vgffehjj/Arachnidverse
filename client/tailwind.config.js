// client/tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ArachnidVerse brand palette
        primary: '#C1121F',
        secondary: '#003049',
        accent: '#FCA311',
        background: '#0B132B',
        webwhite: '#FFFFFF',
      },
      fontFamily: {
        comic: ['"Bangers"', '"Comic Sans MS"', 'cursive'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'web-pattern':
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)",
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
