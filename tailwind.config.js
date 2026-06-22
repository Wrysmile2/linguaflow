/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1a365d',
          50: '#e8eef6',
          100: '#c5d4e6',
          200: '#9fb8d4',
          300: '#789cc2',
          400: '#5280b0',
          500: '#1a365d',
          600: '#162e51',
          700: '#122545',
          800: '#0e1d39',
          900: '#0a142d',
        },
        accent: {
          DEFAULT: '#f6ad55',
          50: '#fef9f0',
          100: '#fcf0db',
          200: '#f9e1b7',
          300: '#f6d293',
          400: '#f6ad55',
          500: '#f49b2c',
          600: '#e8850f',
          700: '#c46d08',
          800: '#9f5506',
          900: '#7a3d04',
        },
        success: {
          DEFAULT: '#38a169',
          50: '#eaf6ed',
          100: '#cdead0',
          200: '#a3deb3',
          300: '#7dce96',
          400: '#57be79',
          500: '#38a169',
          600: '#2d8754',
          700: '#236d43',
          800: '#1a5332',
          900: '#113921',
        },
        background: {
          DEFAULT: '#faf5eb',
          secondary: '#f7f7f7',
          dark: '#1a1a2e',
        },
        text: {
          DEFAULT: '#2d3748',
          light: '#718096',
        },
      },
      fontFamily: {
        serif: ['Noto Serif SC', 'Georgia', 'serif'],
        sans: ['Noto Sans SC', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'bounce-in': 'bounceIn 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(246, 173, 85, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(246, 173, 85, 0.6)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
