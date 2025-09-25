module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./js/*.js",
    "./components/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Gentle romantic warmth
        primary: {
          DEFAULT: "#FFB6C1", // light-pink
          50: "#FFF5F7", // very-light-pink
          100: "#FFE4E8", // lighter-pink
          200: "#FFCCD5", // light-pink-200
          300: "#FFB6C1", // light-pink-300
          400: "#FF9FAD", // medium-pink
          500: "#FF8899", // pink-500
          600: "#E6778A", // darker-pink
          700: "#CC667A", // dark-pink
          800: "#B3556B", // very-dark-pink
          900: "#99445C", // deepest-pink
        },
        
        // Secondary Colors - Soft supporting background
        secondary: {
          DEFAULT: "#FFF0F5", // lavender-blush
          50: "#FFFBFC", // almost-white-pink
          100: "#FFF0F5", // lavender-blush-100
          200: "#FFE6ED", // soft-blush
          300: "#FFDCE5", // light-blush
          400: "#FFD2DD", // medium-blush
          500: "#FFC8D5", // blush-500
        },
        
        // Accent Colors - Interactive moments highlight
        accent: {
          DEFAULT: "#FF69B4", // hot-pink
          50: "#FFF0F8", // very-light-hot-pink
          100: "#FFE1F1", // light-hot-pink
          200: "#FFC2E3", // hot-pink-200
          300: "#FFA3D5", // hot-pink-300
          400: "#FF84C7", // hot-pink-400
          500: "#FF69B4", // hot-pink-500
          600: "#E65FA2", // darker-hot-pink
          700: "#CC5590", // dark-hot-pink
          800: "#B34B7E", // very-dark-hot-pink
        },
        
        // Background Colors - Clean content canvas
        background: "#FFFFFF", // pure-white
        
        // Surface Colors - Subtle card depth
        surface: {
          DEFAULT: "#FAFAFA", // gray-50
          100: "#F5F5F5", // gray-100
          200: "#EEEEEE", // gray-200
        },
        
        // Text Colors - Extended reading comfort
        text: {
          primary: "#2D2D2D", // gray-800
          secondary: "#666666", // gray-600
          tertiary: "#999999", // gray-500
          light: "#CCCCCC", // gray-400
        },
        
        // Status Colors
        success: {
          DEFAULT: "#98FB98", // pale-green
          50: "#F0FFF0", // honeydew
          100: "#E6FFE6", // very-light-green
          500: "#98FB98", // pale-green-500
          600: "#7FE67F", // medium-green
        },
        
        warning: {
          DEFAULT: "#FFE4B5", // moccasin
          50: "#FFFAF0", // floral-white
          100: "#FFE4B5", // moccasin-100
          500: "#FFD700", // gold
        },
        
        error: {
          DEFAULT: "#FFB6C1", // using-primary-for-gentle-error
          50: "#FFF5F7", // very-light-error
          100: "#FFE4E8", // light-error
          500: "#FFB6C1", // error-500
        },
        
        // Border Colors
        border: {
          DEFAULT: "#E5E5E5", // gray-300
          light: "#F0F0F0", // gray-200
          dark: "#D0D0D0", // gray-400
        },
      },
      
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'medium': '0 4px 12px rgba(0, 0, 0, 0.15)',
        'strong': '0 8px 24px rgba(0, 0, 0, 0.2)',
        'romantic': '0 4px 20px rgba(255, 182, 193, 0.3)',
        'accent': '0 4px 20px rgba(255, 105, 180, 0.3)',
      },
      
      borderRadius: {
        'soft': '8px',
        'card': '12px',
        'gentle': '16px',
      },
      
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      
      animation: {
        'gentle-bounce': 'gentleBounce 2s ease-in-out infinite',
        'heart-beat': 'heartBeat 1.5s ease-in-out infinite',
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'romantic-pulse': 'romanticPulse 2s ease-in-out infinite',
      },
      
      keyframes: {
        gentleBounce: {
          '0%, 20%, 50%, 80%, 100%': {
            transform: 'translateY(0)',
          },
          '40%': {
            transform: 'translateY(-10px)',
          },
          '60%': {
            transform: 'translateY(-5px)',
          },
        },
        heartBeat: {
          '0%': {
            transform: 'scale(1)',
          },
          '14%': {
            transform: 'scale(1.1)',
          },
          '28%': {
            transform: 'scale(1)',
          },
          '42%': {
            transform: 'scale(1.1)',
          },
          '70%': {
            transform: 'scale(1)',
          },
        },
        fadeIn: {
          from: {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        slideUp: {
          from: {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        romanticPulse: {
          '0%, 100%': {
            opacity: '1',
          },
          '50%': {
            opacity: '0.8',
          },
        },
      },
      
      transitionDuration: {
        '300': '300ms',
        '600': '600ms',
      },
      
      transitionTimingFunction: {
        'gentle': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'heart': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      
      backdropBlur: {
        'romantic': '8px',
      },
      
      gradientColorStops: {
        'romantic-start': '#FFB6C1',
        'romantic-end': '#FFF0F5',
        'accent-start': '#FF69B4',
        'accent-end': '#FFB6C1',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.text-gradient-romantic': {
          'background': 'linear-gradient(135deg, #FFB6C1 0%, #FF69B4 100%)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        },
        '.bg-gradient-romantic': {
          'background': 'linear-gradient(135deg, #FFB6C1 0%, #FFF0F5 100%)',
        },
        '.bg-gradient-accent': {
          'background': 'linear-gradient(135deg, #FF69B4 0%, #FFB6C1 100%)',
        },
        '.gentle-hover': {
          'transition': 'all 300ms ease-out',
          '&:hover': {
            'transform': 'translateY(-2px)',
            'box-shadow': '0 4px 12px rgba(0, 0, 0, 0.15)',
          },
        },
        '.romantic-focus': {
          '&:focus': {
            'outline': 'none',
            'box-shadow': '0 0 0 3px rgba(255, 182, 193, 0.1)',
            'border-color': '#FFB6C1',
          },
        },
      }
      addUtilities(newUtilities)
    }
  ],
}