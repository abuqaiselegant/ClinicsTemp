/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#4A90C2', light: '#B8D4E8', dark: '#2C6A94' },
        accent:  { DEFAULT: '#F5915A', dark: '#D97540' },
        surface: '#FFFFFF',
        beige:   '#FAF6EF',
        ink:     { DEFAULT: '#1F3A4D', mute: '#5A7080' },
        line:    '#E8E2D6',
        ok:      '#5CB87A',
        err:     '#E05D5D',
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      boxShadow: {
        'card': '0 4px 20px rgba(31, 58, 77, 0.08)',
        'card-hover': '0 8px 32px rgba(31, 58, 77, 0.12)',
        'ring-primary': '0 0 0 2px rgba(74, 144, 194, 0.4)',
      },
      borderRadius: { 'card': '16px', 'btn': '12px' },
    },
  },
  plugins: [],
};
