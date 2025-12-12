/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Paleta de Colores Travesía (basada en tu CSS original y tu JSX)
      colors: {
        'travesia-terra-cotta': '#EB675A',
        'travesia-mandarin': '#ED8343',
        'travesia-peach-yellow': '#FCE5AC',
        'travesia-cultured': '#F4F4F4',
        'travesia-white-chocolate': '#EBE4D8',
        'travesia-dark': '#333',
        'travesia-gray': '#555',
      },
      // Fuente Principal (basada en tu CSS original)
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}