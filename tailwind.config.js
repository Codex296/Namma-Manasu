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
          mist: '#F1EDFA',
          lilac: '#DDD5F0',
          periwinkle: '#8585B5',
          deep: '#5A5A8A',
        },
        sky: {
          pale: '#DCEFFA',
          light: '#BFDDF0',
          muted: '#A9C9D8',
        },
        slate: {
          deep: '#34465A',
          soft: '#52657A',
          muted: '#64768A',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        'calm-sm': '0 2px 10px -2px rgba(52, 70, 90, 0.05)',
        'calm-md': '0 8px 24px -6px rgba(52, 70, 90, 0.07)',
      },
    },
  },
  plugins: [],
};
