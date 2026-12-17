/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#166534',
          dark: '#14532d',
          deep: '#052e16'
        },
        emerald: {
          DEFAULT: '#10B981'
        },
        mist: '#F8FAF7',
        ink: '#1F2937',
        leaf: '#DCFCE7'
      },
      fontFamily: {
        sans: ['Outfit', 'Segoe UI', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif']
      },
      boxShadow: {
        card: '0 18px 50px -24px rgba(22, 101, 52, 0.35)'
      }
    }
  },
  plugins: []
}
