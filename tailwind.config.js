/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./assets/js/**/*.js"
  ],
  safelist: [
    'text-brand-purple',
    'font-bold',
    'border-b-2',
    'border-brand-purple',
    'pb-1',
    'bg-white/95',
    'backdrop-blur-md',
    'shadow-md',
    'py-3',
    'bg-transparent',
    'py-5',
    'hidden',
    'opacity-0',
    'opacity-100',
    'pointer-events-none',
    'pointer-events-auto',
    'translate-x-6',
    'translate-x-0',
    'w-3',
    'w-8',
    'bg-gray-300',
    'bg-gradient-digitalista'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: '#FF4D80',
          purple: '#5C34FC',
          violet: '#7C3AED',
          indigo: '#4F46E5',
          cyan: '#38BDF8',
          blue: '#2563EB',
          dark: '#0A0E1A',
          card: '#111827',
          gray: '#64748B',
          light: '#F8FAFC'
        }
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif']
      }
    },
  },
  plugins: [],
}
