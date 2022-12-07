/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        some: {
          random: {
            color: '#123456'
          }
        }
      }
    }
  },
  plugins: [require('daisyui')]
};
