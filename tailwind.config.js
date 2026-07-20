/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        apple: {
          text: '#1d1d1f',
          secondary: '#6e6e73',
          blue: '#0071e3',
          bg: '#ffffff',
          bgAlt: '#f5f5f7',
        },
      },
      fontFamily: {
        heading: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'sans-serif'],
        body: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Text', 'sans-serif'],
      },
      fontSize: {
        'apple-hero': ['80px', { lineHeight: '1.05', fontWeight: '700' }],
        'apple-headline': ['48px', { lineHeight: '1.1', fontWeight: '700' }],
        'apple-subheadline': ['40px', { lineHeight: '1.15', fontWeight: '600' }],
        'apple-body': ['17px', { lineHeight: '1.6', fontWeight: '400' }],
        'apple-nav': ['14px', { lineHeight: '1.4', fontWeight: '400' }],
      },
      borderRadius: {
        'apple': '18px',
        'apple-button': '980px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'scroll': 'scroll 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
