/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        deep: '#0A0E17',
        panel: '#131A2A',
        panel2: '#1B2436',
        line: '#2A3650',
        cyan: {
          DEFAULT: '#2DD4FE',
          dim: '#0EA5C4',
        },
        pass: '#14B8A6',
        ink: '#F1F5F9',
        muted: '#8B96AB',
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'sans-serif'],
        body: ['var(--font-jakarta)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(45, 212, 254, 0.35)',
        glowPass: '0 0 30px -8px rgba(20, 184, 166, 0.35)',
      },
      keyframes: {
        blink: {
          '0%, 50%': { opacity: '1' },
          '50.01%, 100%': { opacity: '0' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        floatY: 'floatY 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
