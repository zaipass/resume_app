module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coral: {
          50: '#FFF5F5',
          100: '#FFE8E8',
          200: '#FFC4C4',
          400: '#FF6B6B',
          500: '#FF5252',
          600: '#E55A5A',
        },
        warm: {
          50: '#FFF8F0',
          100: '#FFECD2',
          400: '#FF8E53',
          500: '#FF7A3A',
        }
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'card': '0 2px 12px rgba(255,107,107,0.08)',
        'card-lg': '0 4px 20px rgba(255,107,107,0.12)',
      }
    }
  },
  plugins: [],
  corePlugins: {
    preflight: false
  }
}
