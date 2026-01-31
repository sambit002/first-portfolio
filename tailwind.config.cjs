module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    container: {
      center: true,
      padding: '1rem'
    },
    extend: {
      colors: {
        brand: {
          900: '#0b0b0b', // page black
          800: '#0f0f0f',
          700: '#111111',
          50: '#f8f8f6'
        }
        ,
        accent: {
          DEFAULT: '#1DB954'
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: []
}
