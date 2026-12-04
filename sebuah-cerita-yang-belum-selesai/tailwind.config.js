/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F3EB',
        cream: '#EEE6D8',
        ink: '#382B25',
        muted: '#88776B',
        burgundy: '#814C50',
        beige: '#D9CCBA',
        // Dark reading mode
        night: '#1E1915',
        nightSoft: '#2A221D',
        nightText: '#EDE4D6',
        nightMuted: '#A49382',
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        chapter: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Lora', 'Georgia', 'serif'],
        ui: ['Inter', 'Montserrat', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        reading: '740px',
      },
    },
  },
  plugins: [],
};
