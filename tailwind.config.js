/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-brown': '#4A2C18',
        'cream': '#F4E8D5',
        'sunset-orange': '#FF9A32',
        'ocean-blue': {
          DEFAULT: '#0FA3B1',
          light: '#1B9CE5',
          dark: '#0891A3'
        },
        'turtle-green': '#3DA35D',
      },
      fontFamily: {
        'heading': ['Playfair Display', 'serif'],
        'body': ['Montserrat', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'bubble': 'bubble 4s ease-in-out infinite',
        'wave': 'wave 2s ease-in-out infinite',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
        'slide-in-right': 'slideInRight 0.8s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        bubble: {
          '0%': { transform: 'translateY(100vh) scale(0)', opacity: '0' },
          '50%': { opacity: '0.6' },
          '100%': { transform: 'translateY(-100vh) scale(1)', opacity: '0' },
        },
        wave: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      boxShadow: {
        'card': '0 10px 40px rgba(74, 44, 24, 0.15)',
        'card-hover': '0 20px 60px rgba(74, 44, 24, 0.25)',
        'button': '0 4px 15px rgba(255, 154, 50, 0.4)',
      },
      backgroundImage: {
        'gradient-ocean': 'linear-gradient(180deg, #0FA3B1 0%, #1B9CE5 50%, #0891A3 100%)',
        'gradient-sunset': 'linear-gradient(135deg, #FF9A32 0%, #FFB366 100%)',
        'gradient-brown': 'linear-gradient(180deg, #4A2C18 0%, #5D3A22 100%)',
      },
    },
  },
  plugins: [],
}
