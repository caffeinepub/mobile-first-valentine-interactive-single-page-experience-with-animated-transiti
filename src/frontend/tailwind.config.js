/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'valentine-pink': 'oklch(var(--valentine-pink))',
        'valentine-light': 'oklch(var(--valentine-light))',
        'valentine-rose': 'oklch(var(--valentine-rose))',
        'valentine-deep': 'oklch(var(--valentine-deep))',
        'valentine-accent': 'oklch(var(--valentine-accent))',
        background: 'oklch(var(--background))',
        foreground: 'oklch(var(--foreground))',
        card: {
          DEFAULT: 'oklch(var(--card))',
          foreground: 'oklch(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'oklch(var(--popover))',
          foreground: 'oklch(var(--popover-foreground))'
        },
        primary: {
          DEFAULT: 'oklch(var(--primary))',
          foreground: 'oklch(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'oklch(var(--secondary))',
          foreground: 'oklch(var(--secondary-foreground))'
        },
        muted: {
          DEFAULT: 'oklch(var(--muted))',
          foreground: 'oklch(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'oklch(var(--accent))',
          foreground: 'oklch(var(--accent-foreground))'
        },
        destructive: {
          DEFAULT: 'oklch(var(--destructive))',
          foreground: 'oklch(var(--destructive-foreground))'
        },
        border: 'oklch(var(--border))',
        input: 'oklch(var(--input))',
        ring: 'oklch(var(--ring))',
        chart: {
          '1': 'oklch(var(--chart-1))',
          '2': 'oklch(var(--chart-2))',
          '3': 'oklch(var(--chart-3))',
          '4': 'oklch(var(--chart-4))',
          '5': 'oklch(var(--chart-5))'
        },
        sidebar: {
          DEFAULT: 'oklch(var(--sidebar-background))',
          foreground: 'oklch(var(--sidebar-foreground))',
          primary: 'oklch(var(--sidebar-primary))',
          'primary-foreground': 'oklch(var(--sidebar-primary-foreground))',
          accent: 'oklch(var(--sidebar-accent))',
          'accent-foreground': 'oklch(var(--sidebar-accent-foreground))',
          border: 'oklch(var(--sidebar-border))',
          ring: 'oklch(var(--sidebar-ring))'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        xl: '1.5rem',
        '2xl': '2rem',
        '3xl': '2.5rem',
      },
      boxShadow: {
        'valentine': '0 8px 32px oklch(var(--valentine-rose) / 0.25), 0 4px 16px oklch(var(--valentine-pink) / 0.15)',
        'valentine-strong': '0 12px 48px oklch(var(--valentine-rose) / 0.35), 0 6px 24px oklch(var(--valentine-pink) / 0.25)',
      },
      animation: {
        'drift-photo': 'drift-photo 20s ease-in-out infinite',
        'flow-heart': 'flow-heart 10s linear infinite',
        'transition-heart-flow': 'transition-heart-flow 1.5s ease-in-out forwards',
        'transition-fade': 'transition-fade 1.5s ease-in-out forwards',
        'float-teddy': 'float-teddy 5s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'gentle-sway': 'gentle-sway 3s ease-in-out infinite',
        'fade-in': 'fade-in 0.8s ease-out forwards',
        'fade-to-blank': 'fade-to-blank 3s ease-in-out 2s forwards',
      },
      keyframes: {
        'drift-photo': {
          '0%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '25%': { transform: 'translate3d(10px, -15px, 0) rotate(2deg)' },
          '50%': { transform: 'translate3d(-5px, -25px, 0) rotate(-1deg)' },
          '75%': { transform: 'translate3d(-15px, -10px, 0) rotate(1deg)' },
          '100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
        },
        'flow-heart': {
          '0%': { transform: 'translate3d(0, 100vh, 0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.4' },
          '90%': { opacity: '0.4' },
          '100%': { transform: 'translate3d(20px, -100vh, 0) rotate(360deg)', opacity: '0' },
        },
        'transition-heart-flow': {
          '0%': { transform: 'translate3d(-50px, 100vh, 0) scale(0.8) rotate(0deg)', opacity: '0' },
          '20%': { opacity: '0.8' },
          '80%': { opacity: '0.8' },
          '100%': { transform: 'translate3d(50px, -100vh, 0) scale(1.2) rotate(360deg)', opacity: '0' },
        },
        'transition-fade': {
          '0%': { opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'float-teddy': {
          '0%, 100%': { transform: 'translateY(0) rotate(-5deg)' },
          '50%': { transform: 'translateY(-15px) rotate(5deg)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.2', filter: 'blur(0px)' },
          '50%': { opacity: '0.4', filter: 'blur(2px)' },
        },
        'gentle-sway': {
          '0%, 100%': { transform: 'rotate(-2deg) translateY(0)' },
          '50%': { transform: 'rotate(2deg) translateY(-5px)' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-to-blank': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
}
