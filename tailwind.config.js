/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'bottle-green': '#00332B',
        'forest-deep': '#002620',
        'accent-white': '#F8FAFC',
        'logistics-black': '#0A0A0A',
      },
    },
  },
  plugins: [],
}
