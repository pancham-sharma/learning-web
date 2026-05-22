/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        violet: {
          50: '#f4f6f4',
          100: '#e5eae4',
          200: '#cbd7c9',
          300: '#adc0a8', // on-primary-container
          400: '#51634f', // surface-tint
          500: '#3e4f3c', // primary-container
          600: '#283827', // primary (Moss Green)
          700: '#1d2a1c',
          800: '#101f0f', // on-primary-fixed
          900: '#071007',
          950: '#030803',
        },
        indigo: {
          50: '#fff7f4',
          100: '#ffebdf',
          200: '#ffc6a8',
          300: '#ff996e', // secondary-container
          400: '#d75d2c',
          500: '#b74c20',
          600: '#974723', // secondary (Terracotta)
          700: '#772f0c', // on-secondary-container
          800: '#572006',
          900: '#370e00', // on-secondary-fixed
          950: '#1d0600',
        },
        slate: {
          50: '#fff8f3', // background / surface
          100: '#fbf2ea', // surface-container-low
          200: '#f5ece4', // surface-container
          300: '#efe7df', // surface-container-high
          400: '#eae1d9', // surface-container-highest
          500: '#c4c8bf', // outline-variant
          600: '#747871', // outline
          700: '#444842', // on-surface-variant
          800: '#34302a', // inverse-surface
          900: '#2a2621', // Deep Charcoal-Brown / Ink
          950: '#1f1b16', // on-surface / on-background
        },
        primary: 'var(--primary)',
        'primary-light': 'var(--primary-light)',
        'primary-dark': 'var(--primary-dark)',
        'accent-cyan': 'var(--accent-cyan)',
        'accent-amber': 'var(--accent-amber)',
        success: 'var(--success)',
        danger: 'var(--danger)',
        muted: 'var(--text-muted)',
        base: 'var(--bg-base)',
        surface: 'var(--bg-surface)',
        card: 'var(--bg-card)',
        main: 'var(--text-primary)',
        sub: 'var(--text-secondary)',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['"Nunito Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      borderRadius: {
        xl: '1.5rem',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
        'float-slow': 'floatUp 6s ease-in-out infinite',
        'float-medium': 'floatUp 4s ease-in-out infinite',
        'float-fast': 'floatUp 2.5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s infinite',
        'shimmer': 'shimmer 1.8s infinite linear',
        'spin-slow': 'spin-slow 12s linear infinite',
      },
      transitionTimingFunction: {
        'ease-fast': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-base': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-slow': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'ease-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
      transitionProperty: {
        'width': 'width',
        'spacing': 'margin, padding',
      }
    },
  },
  plugins: [],
}

