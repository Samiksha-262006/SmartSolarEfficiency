/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        solar: {
          yellow: '#f59e0b',
          amber: '#fbbf24',
          gold: '#d97706'
        },
        efficiency: {
          green: '#10b981',
          emerald: '#059669'
        },
        fault: {
          red: '#f43f5e',
          rose: '#e11d48'
        },
        comm: {
          blue: '#38bdf8',
          sky: '#0284c7'
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
