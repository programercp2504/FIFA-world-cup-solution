/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        stadium: {
          background: '#07111F',
          sidebar: '#0B1728',
          card: '#111F33',
          blue: '#38BDF8',
          green: '#22C55E',
          warning: '#F59E0B',
          critical: '#EF4444',
        },
      },
    },
  },
  plugins: [],
};
