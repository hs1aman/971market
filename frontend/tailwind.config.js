/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#D32F2F',
        secondary: '#1976D2',
        accent: '#FFA726',
        dark: '#1a1a1a',
        light: '#f5f5f5',
        brand: {
          green: '#22C55E',
          teal: '#10B981',
          blue: '#0369A1',
          cyan: '#06B6D4',
          purple: '#8B5CF6',
          pink: '#EC4899',
        },
      },
      fontFamily: {
        'cairo': ['Cairo', 'system-ui', 'sans-serif'],
        'sans': ['Cairo', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'hover': '0 4px 16px rgba(0, 0, 0, 0.15)',
        'brand': '0 0 20px rgba(34, 197, 94, 0.3)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #22C55E 0%, #10B981 50%, #0369A1 100%)',
      },
    },
  },
  plugins: [],
};
