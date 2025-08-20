/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './layout/**/*.liquid',
    './templates/**/*.{liquid,json}',
    './sections/**/*.liquid',
    './snippets/**/*.liquid',
    './assets/**/*.js' 
  ],
  theme: {
    extend: {
      height:{
        '94': '22rem'
      }
    },
  },
  plugins: [],
}

