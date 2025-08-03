/** @type {import('tailwindcss').Config} */
const scrollbarHide = require('tailwind-scrollbar-hide');
const animate = require('tw-animate-css');

module.exports = {
  content: [
    './index.html',
    './App.css',
    './app/**/*.{js,ts,jsx,tsx}',   
    './src/**/*.{js,ts,jsx,tsx}',   
    './pages/**/*.{js,ts,jsx,tsx}', 
  ],
  theme: {
    extend: {},
  },
  plugins: [scrollbarHide, animate],
};
