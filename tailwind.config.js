/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'ck-navy':'#0a2463','ck-blue':'#1565c0',
        'ck-sky':'#29b6f6','ck-light':'#e3f2fd','ck-dark':'#050e24'
      }
    }
  },
  plugins: []
}
