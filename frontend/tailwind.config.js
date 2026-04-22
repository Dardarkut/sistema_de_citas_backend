/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef5ff',
          100: '#d9e8ff',
          200: '#bcd7ff',
          300: '#8fbbff',
          400: '#5a95ff',
          500: '#356fff',
          600: '#1f52f5',
          700: '#1b42e1',
          800: '#1d38b6',
          900: '#1d328f'
        }
      },
      boxShadow: {
        soft: '0 20px 45px rgba(15, 23, 42, 0.08)',
        glow: '0 12px 40px rgba(53, 111, 255, 0.22)'
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at top left, rgba(53,111,255,0.20), transparent 38%), radial-gradient(circle at bottom right, rgba(34,197,94,0.16), transparent 32%)'
      }
    }
  },
  plugins: []
};
