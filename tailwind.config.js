/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pure: '#FFFFFF',
        cloud: '#F8FAFD',
        lavender: {
          DEFAULT: '#DCD3F0',
          mist: '#EEE8F8',
          lilac: '#DCD3F0',
          periwinkle: '#9295C7',
          deep: '#46546D',
        },
        pastel: {
          pink: '#F6DDE7',
          peach: '#F8E2D4',
        },
        sky: {
          pale: '#CDE7F5',
          light: '#BBD7EE',
          muted: '#BBD7EE',
        },
        slate: {
          deep: '#46546D',
          soft: '#5B6A84',
          muted: '#6E7D96',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        'calm-sm': '0 4px 16px -4px rgba(70, 84, 109, 0.06)',
        'calm-md': '0 12px 32px -8px rgba(70, 84, 109, 0.10)',
        'glass': '0 8px 32px 0 rgba(146, 149, 199, 0.18)',
      },
      keyframes: {
        cloudDriftSlow: {
          '0%': { transform: 'translate3d(-4%, 0, 0)' },
          '50%': { transform: 'translate3d(4%, -8px, 0)' },
          '100%': { transform: 'translate3d(-4%, 0, 0)' },
        },
        cloudDriftReverse: {
          '0%': { transform: 'translate3d(4%, 0, 0)' },
          '50%': { transform: 'translate3d(-4%, 6px, 0)' },
          '100%': { transform: 'translate3d(4%, 0, 0)' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
      },
      animation: {
        'cloud-slow': 'cloudDriftSlow 28s ease-in-out infinite',
        'cloud-reverse': 'cloudDriftReverse 34s ease-in-out infinite',
        'float-gentle': 'floatGentle 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
