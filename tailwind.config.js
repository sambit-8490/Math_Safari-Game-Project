/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}", 
    "./components/**/*.{js,jsx,ts,tsx}", 
    "./app/**/*.{js,jsx,ts,tsx}", 
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        fredoka: ['Fredoka', 'sans-serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "sway": {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        "sway-slow": {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
        "twinkle": {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "0.8" },
        },
        "butterfly": {
          "0%": { transform: "translate(0, 0) rotate(0deg)" },
          "25%": { transform: "translate(30px, -20px) rotate(10deg)" },
          "50%": { transform: "translate(60px, -5px) rotate(-5deg)" },
          "75%": { transform: "translate(30px, 15px) rotate(8deg)" },
          "100%": { transform: "translate(0, 0) rotate(0deg)" },
        },
        "bounce-gentle": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "fly-across": {
          "0%": { transform: "translateX(-120px) translateY(0)" },
          "25%": { transform: "translateX(25vw) translateY(-18px)" },
          "50%": { transform: "translateX(50vw) translateY(8px)" },
          "75%": { transform: "translateX(75vw) translateY(-12px)" },
          "100%": { transform: "translateX(110vw) translateY(0)" },
        },
        "fly-across-reverse": {
          "0%": { transform: "translateX(110vw) translateY(0) scaleX(-1)" },
          "25%": { transform: "translateX(75vw) translateY(-14px) scaleX(-1)" },
          "50%": { transform: "translateX(50vw) translateY(10px) scaleX(-1)" },
          "75%": { transform: "translateX(25vw) translateY(-8px) scaleX(-1)" },
          "100%": { transform: "translateX(-120px) translateY(0) scaleX(-1)" },
        },
        "butterfly-fly": {
          "0%": { transform: "translate(0, 0) rotate(0deg) scale(1)" },
          "15%": { transform: "translate(40px, -30px) rotate(8deg) scale(1.05)" },
          "30%": { transform: "translate(90px, -10px) rotate(-5deg) scale(0.95)" },
          "45%": { transform: "translate(130px, -40px) rotate(12deg) scale(1.02)" },
          "60%": { transform: "translate(80px, 10px) rotate(-8deg) scale(0.98)" },
          "75%": { transform: "translate(30px, -20px) rotate(6deg) scale(1.03)" },
          "100%": { transform: "translate(0, 0) rotate(0deg) scale(1)" },
        },
        "wing-flap": {
          "0%, 100%": { transform: "scaleY(1)" },
          "50%": { transform: "scaleY(0.3)" },
        },
        "hop": {
          "0%, 100%": { transform: "translateY(0)" },
          "40%": { transform: "translateY(-20px)" },
          "60%": { transform: "translateY(-20px)" },
        },
        "train-enter": {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in-up": "fade-in-up 0.5s ease-out forwards",
        "sway": "sway 4s ease-in-out infinite",
        "sway-slow": "sway-slow 6s ease-in-out infinite",
        "twinkle": "twinkle 3s ease-in-out infinite",
        "butterfly": "butterfly 8s ease-in-out infinite",
        "bounce-gentle": "bounce-gentle 2s ease-in-out infinite",
        "fly-across": "fly-across 12s linear infinite",
        "fly-across-reverse": "fly-across-reverse 14s linear infinite",
        "butterfly-fly": "butterfly-fly 10s ease-in-out infinite",
        "wing-flap": "wing-flap 0.3s ease-in-out infinite",
        "hop": "hop 0.5s ease-in-out",
        "train-enter": "train-enter 0.7s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};