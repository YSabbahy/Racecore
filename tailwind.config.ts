import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    screens: {
      sm: "480px",
      md: "768px",
      lg: "992px",
      xl: "1200px",
    },
    extend: {
      colors: {
        bg: "#060606",
        panel: "#0b0b0b",
        panel2: "#0d0d0d",
        line: "#161616",
        red: {
          DEFAULT: "#cc1520",
          dark: "#8f0e18",
        },
        text: {
          DEFAULT: "#f4f4f4",
          muted: "#a8a8a8",
          dim: "#666666",
          dimmer: "#444444",
        },
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        poppins: ["Poppins", "Arial", "sans-serif"],
      },
      keyframes: {
        pageFadeIn: {
          to: { opacity: "1" },
        },
        heroIn: {
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(50px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseBorder: {
          "0%": { borderColor: "#1a1a1a" },
          "50%": { borderColor: "#cc1520" },
          "100%": { borderColor: "#1a1a1a" },
        },
      },
      animation: {
        pageFadeIn: "pageFadeIn 0.8s ease forwards",
        heroIn: "heroIn 0.8s ease forwards",
        slideUp: "slideUp 0.8s ease-out forwards",
        pulseBorder: "pulseBorder 1.5s infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
