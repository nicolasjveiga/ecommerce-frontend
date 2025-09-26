/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    // se usar `src/`, inclui também
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      // aqui acrescenta se quiser animações, tamanhos, etc
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
      },
    }
  },
  plugins: [
    // se for usar plugins como forms, typography etc
    // ex: require("@tailwindcss/forms"),
  ],
  darkMode: "class", // se você usar tema dark com classe .dark
};
