/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFCF8',
          100: '#FFF8F0', // Prompt: warm cream #FFF8F0
          200: '#FDF1E3',
          300: '#F9E5CF',
          DEFAULT: '#FFF8F0',
        },
        peach: {
          50: '#FDF6F2',
          100: '#FAE8DF',
          200: '#F5D6C6', // Prompt: soft peach #F5D6C6
          300: '#ECC0A9',
          400: '#E1A68C',
          DEFAULT: '#F5D6C6',
        },
        terracotta: {
          50: '#FBF2EE',
          100: '#F5DFD7',
          200: '#EABFAe',
          300: '#DD9E84',
          400: '#D28164',
          500: '#C87558', // Prompt: terracotta #C87558
          600: '#B45F43',
          700: '#954932',
          800: '#7B3B28',
          900: '#643223',
          DEFAULT: '#C87558',
        },
        rose: {
          muted: '#D99A9A', // Prompt: dusty rose #D99A9A
          light: '#F4DDDD',
          soft: '#E8BDBD',
          dark: '#B86F6F',
        },
        lavender: {
          muted: '#B8A6CC', // Prompt: muted lavender #B8A6CC
          light: '#ECE5F4',
          soft: '#D2C5E2',
          dark: '#8C75A7',
        },
        cocoa: {
          50: '#F5F2F0',
          100: '#E3DDD8',
          200: '#C1B6AD',
          300: '#9E8F82',
          400: '#7A6B60',
          500: '#5C4E46',
          600: '#45352F', // Prompt: deep cocoa #45352F
          700: '#382B26',
          800: '#2C221E',
          900: '#1F1815',
          DEFAULT: '#45352F',
        },
        sage: {
          muted: '#A9B9A0', // Prompt: muted sage #A9B9A0
          light: '#E8EFE5',
          soft: '#C9D6C2',
          dark: '#7A8E71',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        'warm-sm': '0 2px 8px -2px rgba(69, 53, 47, 0.06), 0 1px 4px -1px rgba(69, 53, 47, 0.04)',
        'warm-md': '0 8px 24px -4px rgba(69, 53, 47, 0.08), 0 2px 8px -2px rgba(69, 53, 47, 0.04)',
        'warm-lg': '0 16px 36px -6px rgba(69, 53, 47, 0.12), 0 4px 12px -2px rgba(69, 53, 47, 0.06)',
        'glow-terracotta': '0 0 24px rgba(200, 117, 88, 0.25)',
        'glow-sage': '0 0 24px rgba(169, 185, 160, 0.3)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseGently: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.03)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.28)' },
        },
      },
      animation: {
        'float-slow': 'float 5s ease-in-out infinite',
        'pulse-gentle': 'pulseGently 3s ease-in-out infinite',
        'breathe-cycle': 'breathe 16s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
