/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm autumn-inspired palette
        primary: {
          light: '#f5d5c8',
          DEFAULT: '#e8b4a0',
          dark: '#d89a7f',
        },
        secondary: {
          light: '#ffeee6',
          DEFAULT: '#f7dfd5',
          dark: '#ecc9ba',
        },
        accent: {
          coral: '#e88b72',
          orange: '#f5a672',
          peach: '#fcb891',
          cream: '#fef5f0',
        },
        neutral: {
          50: '#fef9f7',
          100: '#fef5f1',
          200: '#fce8de',
          300: '#f5d5c8',
          400: '#e8b4a0',
          500: '#d89a7f',
          600: '#b67a62',
          700: '#8f5e4b',
          800: '#6d4838',
          900: '#4a3026',
        }
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px rgba(232, 139, 114, 0.1)',
        'card': '0 4px 20px rgba(232, 139, 114, 0.15)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      }
    },
  },
  plugins: [],
}
