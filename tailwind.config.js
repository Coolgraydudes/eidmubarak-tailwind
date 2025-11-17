 /** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        primary: '#fff',
        secondary: '#282525',
        accent: '#d32b38',
        fixe: '#3D3C58',
        lunar: '#EEDDDD'
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}