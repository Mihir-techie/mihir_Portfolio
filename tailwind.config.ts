import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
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
        inter: ['Inter', 'sans-serif'],
        display: ['Hubot Sans', 'sans-serif'],
        headline: ['Hubot Sans', 'sans-serif'],
        title: ['Hubot Sans', 'sans-serif'],
        body: ['Commissioner', 'sans-serif'],
        label: ['Chivo Mono', 'sans-serif'],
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
        "light-primary": "#00324B",
        "light-on-primary": "#FFFFFF",
        "light-primary-container": "#1B4965",
        "light-on-primary-container": "#8EB8D8",
        "light-secondary": "#A23E18",
        "light-on-secondary": "#FFFFFF",
        "light-secondary-container": "#FE8357",
        "light-on-secondary-container": "#6F2000",
        "light-tertiary": "#452900",
        "light-on-tertiary": "#FFFFFF",
        "light-tertiary-container": "#603E0D",
        "light-on-tertiary-container": "#DBAA70",
        "light-error": "#BA1A1A",
        "light-on-error": "#FFFFFF",
        "light-error-container": "#FFDAD6",
        "light-on-error-container": "#93000A",
        "light-background": "#F9F9FC",
        "light-on-background": "#1A1C1E",
        "light-surface": "#F9F9FC",
        "light-surface-dim": "#D9DADC",
        "light-surface-bright": "#F9F9FC",
        "light-surface-container-lowest": "#FFFFFF",
        "light-surface-container-low": "#F3F3F6",
        "light-surface-container": "#EEEEF0",
        "light-surface-container-high": "#E8E8EA",
        "light-surface-container-highest": "#E2E2E5",
        "light-on-surface": "#1A1C1E",
        "light-surface-variant": "#DEE3EA",
        "light-on-surface-variant": "#41474D",
        "light-outline": "#72787E",
        "light-outline-variant": "#C1C7CE",
        "light-inverse-surface": "#2F3133",
        "light-inverse-on-surface": "#F0F0F3",
        "light-inverse-primary": "#A1CCED",
        "light-shadow": "#000000",
        "light-scrim": "#000000",
        "dark-primary": "#A1CCED",
        "dark-on-primary": "#00344E",
        "dark-primary-container": "#1B4965",
        "dark-on-primary-container": "#8EB8D8",
        "dark-secondary": "#FFB59C",
        "dark-on-secondary": "#5C1900",
        "dark-secondary-container": "#852A03",
        "dark-on-secondary-container": "#FFA080",
        "dark-tertiary": "#F0BD81",
        "dark-on-tertiary": "#472A00",
        "dark-tertiary-container": "#603E0D",
        "dark-on-tertiary-container": "#DBAA70",
        "dark-error": "#FFB4AB",
        "dark-on-error": "#690005",
        "dark-error-container": "#93000A",
        "dark-on-error-container": "#FFDAD6",
        "dark-background": "#111416",
        "dark-on-background": "#E2E2E5",
        "dark-surface": "#111416",
        "dark-surface-dim": "#111416",
        "dark-surface-bright": "#37393C",
        "dark-surface-container-lowest": "#0C0E10",
        "dark-surface-container-low": "#1A1C1E",
        "dark-surface-container": "#1E2022",
        "dark-surface-container-high": "#282A2C",
        "dark-surface-container-highest": "#333537",
        "dark-on-surface": "#E2E2E5",
        "dark-surface-variant": "#41474D",
        "dark-on-surface-variant": "#C1C7CE",
        "dark-outline": "#8B9198",
        "dark-outline-variant": "#41474D",
        "dark-inverse-surface": "#E2E2E5",
        "dark-inverse-on-surface": "#2F3133",
        "dark-inverse-primary": "#386380",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "64px",
        "page-margin": "24px",
      },
      fontSize: {
        "display-lg": ["56px", { lineHeight: "64px", letterSpacing: "-1px", fontWeight: "700" }],
        "display-lg-mobile": ["32px", { lineHeight: "38px", letterSpacing: "-0.5px", fontWeight: "700" }],
        "headline-lg": ["36px", { lineHeight: "44px", letterSpacing: "-0.5px", fontWeight: "700" }],
        "headline-lg-mobile": ["26px", { lineHeight: "32px", letterSpacing: "-0.25px", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "32px", letterSpacing: "-0.25px", fontWeight: "600" }],
        "title-md": ["18px", { lineHeight: "26px", letterSpacing: "0px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" }],
        "body-md": ["15px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" }],
        "body-sm": ["13px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "600" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.25px", fontWeight: "500" }],
      },
      transitionDuration: {
        "state-change": "120ms",
        "surface-enter": "240ms",
        "surface-exit": "150ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
        "surface-exit": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
        "surface-exit": "cubic-bezier(0.3, 0, 1, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "fade-in": {
          "0%": {
            opacity: "0",
            transform: "translateY(20px)"
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)"
          }
        },
        "slide-in-left": {
          "0%": {
            opacity: "0",
            transform: "translateX(-50px)"
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)"
          }
        },
        "slide-in-right": {
          "0%": {
            opacity: "0",
            transform: "translateX(50px)"
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)"
          }
        },
        "scale-in": {
          "0%": {
            opacity: "0",
            transform: "scale(0.9)"
          },
          "100%": {
            opacity: "1",
            transform: "scale(1)"
          }
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" }
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px hsl(var(--primary) / 0.4), 0 0 40px hsl(var(--accent) / 0.2)" },
          "50%": { boxShadow: "0 0 40px hsl(var(--primary) / 0.8), 0 0 80px hsl(var(--accent) / 0.5)" }
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        "tilt": {
          "0%, 100%": { transform: "rotate(-1deg)" },
          "50%": { transform: "rotate(1deg)" }
        },
        "web-sway": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-8px) rotate(2deg)" }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.6s ease-out",
        "slide-in-left": "slide-in-left 0.6s ease-out",
        "slide-in-right": "slide-in-right 0.6s ease-out",
        "scale-in": "scale-in 0.6s ease-out",
        "float": "float 3s ease-in-out infinite",
        "spin-slow": "spin-slow 12s linear infinite",
        "pulse-glow": "pulse-glow 2.5s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
        "tilt": "tilt 6s ease-in-out infinite",
        "web-sway": "web-sway 4s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
