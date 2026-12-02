/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rosePink: {
          50: '#ffe8ef',
          100: '#ffd0df',
          200: '#ffb5cc',
          300: '#ff8fb2',
          400: '#fb608d',
          500: '#f43f75',
          600: '#e11d59',
          700: '#be1245',
          800: '#9f123c',
          900: '#841336',
          950: '#4c051a',
        },
        blush: {
          50: '#ffedf3',
          100: '#ffd8e6',
          200: '#ffbfd7',
          300: '#ffa1c5',
          400: '#f978ab',
          500: '#f05292',
          600: '#df2f77',
        },
        babyPink: {
          100: '#ffe0ed',
          200: '#ffc2dc',
          300: '#ffa1c8',
          400: '#f773ab',
          500: '#ea5596',
        },
        roseGold: {
          100: '#fae8e2',
          200: '#f5d3c8',
          300: '#e8b5a5',
          400: '#d99785',
          500: '#c57864',
          600: '#ab5c49',
        },
        softPeach: {
          50: '#ffefe8',
          100: '#ffded0',
          200: '#ffc7b3',
          300: '#ffa98f',
          400: '#fb8866',
        },
        warmCream: {
          50: '#fffefc',
          100: '#fffaf3',
          200: '#fef5e7',
          300: '#fdedd4',
        },
        mauve: {
          600: '#7e4b6d',
          700: '#683b58',
          800: '#542d46',
          900: '#412236',
          950: '#2b1323',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Cormorant Garamond', 'Georgia', 'serif'],
        cinzel: ['Cinzel', '"Playfair Display"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        script: ['"Dancing Script"', '"Great Vibes"', 'cursive'],
        handwritten: ['"Caveat"', '"Dancing Script"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-pink': '0 0 30px -2px rgba(244, 63, 117, 0.45)',
        'glow-rose-gold': '0 0 30px -2px rgba(217, 151, 133, 0.45)',
        'romantic-card': '0 20px 45px -10px rgba(159, 18, 60, 0.12), 0 0 1px 1px rgba(255, 255, 255, 0.8) inset',
        'romantic-elevated': '0 25px 50px -12px rgba(159, 18, 60, 0.2), 0 0 0 1.5px rgba(255, 255, 255, 0.7)',
      },
    },
  },
  plugins: [],
}
