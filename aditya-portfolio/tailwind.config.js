/** @type {import('tailwindcss').Config} */
module.exports = {
  // Enable dark mode via class strategy (controlled by next-themes)
  darkMode: "class",

  // Tell Tailwind where to look for class names
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      // ── Custom color palette ──────────────────────────────────────────────
      colors: {
        // Primary accent — electric teal/cyan
        accent: {
          DEFAULT: "#00D4FF",
          dark: "#00A3CC",
          light: "#7EEEFF",
        },
        // Secondary accent — warm gold for finance/quant feel
        gold: {
          DEFAULT: "#F5C842",
          dark: "#D4A017",
        },
        // Dark background shades
        dark: {
          900: "#050810",
          800: "#090D1A",
          700: "#0E1525",
          600: "#141D33",
          500: "#1B2640",
        },
        // Light background shades
        light: {
          50:  "#F8FAFF",
          100: "#EEF2FF",
          200: "#E0E7FF",
        },
      },

      // ── Custom fonts ──────────────────────────────────────────────────────
      fontFamily: {
        // Display font — used for headings
        display: ["'Syne'", "sans-serif"],
        // Body font — used for paragraphs
        body: ["'DM Sans'", "sans-serif"],
        // Monospace — used for code snippets
        mono: ["'JetBrains Mono'", "monospace"],
      },

      // ── Custom animations ─────────────────────────────────────────────────
      animation: {
        "fade-in":      "fadeIn 0.8s ease forwards",
        "slide-up":     "slideUp 0.7s ease forwards",
        "slide-right":  "slideRight 0.7s ease forwards",
        "glow-pulse":   "glowPulse 3s ease-in-out infinite",
        "float":        "float 6s ease-in-out infinite",
        "spin-slow":    "spin 8s linear infinite",
        "gradient-x":   "gradientX 6s ease infinite",
      },

      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideRight: {
          "0%":   { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0,212,255,0.3)" },
          "50%":      { boxShadow: "0 0 50px rgba(0,212,255,0.7)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-20px)" },
        },
        gradientX: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":      { backgroundPosition: "100% 50%" },
        },
      },

      // ── Background sizes for gradient animation ───────────────────────────
      backgroundSize: {
        "300%": "300%",
      },
    },
  },

  plugins: [],
};
