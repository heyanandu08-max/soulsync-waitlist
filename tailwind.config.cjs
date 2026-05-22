module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F1E8',
        sands: '#E8DCCB',
        cream: '#EDE2D2',
        taupe: '#D5C0AA',
        dusty: '#C7A79A',
        mocha: '#9C7C67',
        clay: '#8A6A58',
        cocoa: '#6E5447',
        coffee: '#4E3B34'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: []
}
