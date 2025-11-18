/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'muji-bg': '#F5F5EE',
        'muji-card': '#FFFFFF',
        'muji-border': '#E5E5E0',
        'muji-text': '#333333',
        'muji-gray': '#888888',
        'muji-light': '#FAFAF8',
      },
      fontFamily: {
        'sans': ['Pretendard', 'Noto Sans KR', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
