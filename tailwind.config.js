import { fontFamily } from 'tailwindcss/defaultTheme';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        lg: '1200px'
      }
    },
    extend: {
      colors: {
        background: '#0b0f1a',
        foreground: '#e5e7eb',
        panel: '#111828',
        accent: '#1d4ed8',
        gain: '#22c55e',
        loss: '#f87171'
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'Inter', ...fontFamily.sans]
      },
      boxShadow: {
        depth: '0 10px 40px rgba(0,0,0,0.35)'
      }
    }
  },
  plugins: [animate]
};
