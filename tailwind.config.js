/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/components/**/*.{js,jsx}", './public/index.html'],
  theme: {
    extend: {
     theme: {
      extend: {
      screens: {
        '3xl': '1920px',
        '4k': '2560px',
      },
    },
  },
  
    },
  },
  plugins: [],
}

