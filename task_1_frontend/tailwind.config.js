/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Sora"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Core dark-SaaS surface scale
        surface: {
          DEFAULT: '#0B0D13',
          raised: '#12141C',
          elevated: '#191C26',
          border: '#242835',
        },
        // Signature accent — electric indigo, used sparingly (buttons, active nav, links)
        accent: {
          50: '#EEF0FF',
          100: '#E0E3FF',
          300: '#ABAFFF',
          400: '#7C82F5',
          500: '#5B5FEF',
          600: '#4548D6',
          700: '#3638AD',
        },
        // Status / semantic colors used consistently across badges, priority bars, charts
        status: {
          todo: '#8B93A7',
          progress: '#5B5FEF',
          review: '#F59E0B',
          done: '#2DD4BF',
        },
        priority: {
          low: '#8B93A7',
          medium: '#5B9EF5',
          high: '#F59E0B',
          urgent: '#F43F5E',
        },
        ink: {
          DEFAULT: '#E7E9EE',
          muted: '#9399AC',
          faint: '#5E6577',
        },
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(0,0,0,0.4), 0 1px 3px 0 rgba(0,0,0,0.3)',
        popover: '0 8px 24px -4px rgba(0,0,0,0.5), 0 2px 6px -2px rgba(0,0,0,0.4)',
      },
      borderRadius: {
        xl2: '1rem',
      },
      keyframes: {
        'fade-in': { from: { opacity: 0 }, to: { opacity: 1 } },
        'scale-in': { from: { opacity: 0, transform: 'scale(0.96)' }, to: { opacity: 1, transform: 'scale(1)' } },
      },
      animation: {
        'fade-in': 'fade-in 0.15s ease-out',
        'scale-in': 'scale-in 0.15s ease-out',
      },
    },
  },
  plugins: [],
};
