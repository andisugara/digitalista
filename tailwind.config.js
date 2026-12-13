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
    'bg-white/80',
    'backdrop-blur-xl',
    'backdrop-blur-md',
    'shadow-md',
    'shadow-lg',
    'shadow-slate-900/5',
    'py-2.5',
    'py-3.5',
    'hidden',
    'opacity-0',
    'opacity-100',
    'pointer-events-none',
    'pointer-events-auto',
    'translate-x-6',
    'translate-x-0',
    'translate-y-4',
    'translate-y-0',
    'scale-95',
    'scale-100',
    'w-3',
    'w-9',
    'bg-slate-300',
    'bg-gradient-digitalista',
    'text-white',
    'bg-white',
    'text-slate-700',
    'hover:bg-slate-100',
    'is-visible',
    'opacity-40',
    'opacity-55',
    'ring-1',
    'ring-2',
    'ring-brand-pink',
    'ring-white/15',
    'border',
    'border-slate-200'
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
