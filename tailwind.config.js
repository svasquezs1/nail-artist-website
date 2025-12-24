/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          pink: "#FFE5E5",
          gold: "#D4AF37",
          dark: "#0F172A",
          roseDark: "#831843",
        },
      },
    },
  },
  plugins: [],
};
