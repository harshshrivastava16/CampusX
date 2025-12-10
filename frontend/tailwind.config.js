/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-green': '#10B981',
        'light-green': '#D1FAE5',
        'dark-green': '#059669',
        white: '#FFFFFF',
        'navbar-bg': '#CBBD93',
        'navbar-bg-end': '#E0D6B8',
        'navbar-text': '#4B4732',
        'navbar-logo': '#C1A874',
        'navbar-accent': '#B7A67B',
      },
      backgroundImage: {
        'sand-fade': 'linear-gradient(135deg, #CBBD93 0%, #E0D6B8 100%)',
      },
    },
  },
  plugins: [],
}
