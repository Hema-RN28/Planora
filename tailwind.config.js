export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cosmic: '#191c2b',
        aurora: '#6c63ff',
        blush: '#ff5fa0',
        mint: '#3cf2be',
        twilight: '#0d1120'
      },
      boxShadow: {
        glow: '0 30px 80px rgba(108, 99, 255, 0.18)',
        panel: '0 24px 60px rgba(6, 9, 25, 0.25)'
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at top left, rgba(108,99,255,0.22), transparent 30%), radial-gradient(circle at bottom right, rgba(255,95,160,0.18), transparent 28%)'
      }
    }
  },
  plugins: []
};
