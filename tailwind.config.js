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
        cloud: '#F8F6FC',
        lavender: {
          DEFAULT: '#D9C9F5',
          mist: '#E9DFF9',
          lilac: '#CBB8F0',
          periwinkle: '#8585B5',
          deep: '#55536A',
        },
        pastel: {
          pink: '#F5D9E9',
          peach: '#F8E3D5',
        },
        sky: {
          pale: '#D7ECFA',
          light: '#B9DDF5',
          muted: '#B9DDF5',
        },
        slate: {
          deep: '#55536A',
          soft: '#68667E',
          muted: '#7B7991',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        'calm-sm': '0 4px 16px -4px rgba(85, 83, 106, 0.06)',
        'calm-md': '0 12px 32px -8px rgba(85, 83, 106, 0.10)',
        'glass': '0 8px 32px 0 rgba(203, 184, 240, 0.22)',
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
        wisteriaSway: {
          '0%, 100%': { transform: 'rotate(-1.2deg)' },
          '50%': { transform: 'rotate(1.2deg)' },
        },
      },
      animation: {
        'cloud-slow': 'cloudDriftSlow 28s ease-in-out infinite',
        'cloud-reverse': 'cloudDriftReverse 34s ease-in-out infinite',
        'float-gentle': 'floatGentle 7s ease-in-out infinite',
        'wisteria-sway': 'wisteriaSway 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
