/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0E2136',
          soft: '#4C5A6B',
          faint: '#8A96A3',
        },
        mist: {
          DEFAULT: '#F4F6F8',
          dark: '#EBEEF1',
        },
        primary: {
          DEFAULT: '#0B3D62',
          50: '#E7EEF3',
          100: '#C7D9E5',
          400: '#1C5C8C',
          600: '#0B3D62',
          700: '#082B47',
          900: '#051A2C',
        },
        midnight: {
          900: '#050C15',
          800: '#0B1826',
          700: '#132538',
          600: '#1C3650',
        },
        accent: {
          DEFAULT: '#E8791D',
          50: '#FDEEDD',
          100: '#FBDCBB',
          400: '#F08B34',
          600: '#E8791D',
          700: '#C9640F',
        },
        gold: {
          DEFAULT: '#B4863A',
          soft: '#F1E4CB',
        },
        line: '#E3E7EC',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      maxWidth: {
        container: '1280px',
      },
      boxShadow: {
        soft: '0 2px 16px rgba(14, 33, 54, 0.06)',
        card: '0 8px 30px rgba(14, 33, 54, 0.08)',
        lift: '0 20px 40px rgba(14, 33, 54, 0.12)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        dash: {
          to: { strokeDashoffset: '-24' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        dash: 'dash 1.2s linear infinite',
      },
    },
  },
  plugins: [],
}