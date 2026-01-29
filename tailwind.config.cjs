/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        serif: ["'Playfair Display'", "serif"],
        body: ["'Source Sans 3'", "sans-serif"]
      },
      colors: {
        ink: "#0c1110",
        moss: "#0f2f27",
        lime: "#d4ff5a",
        sand: "#f7f1e6",
        clay: "#e7d9c2",
        copper: "#b56d2f"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "pulse-soft": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.7" },
          "50%": { transform: "scale(1.05)", opacity: "1" }
        },
        "drift": {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
          "100%": { transform: "translateY(0px)" }
        }
      },
      animation: {
        "fade-up": "fade-up 700ms ease-out both",
        "pulse-soft": "pulse-soft 6s ease-in-out infinite",
        drift: "drift 7s ease-in-out infinite"
      },
      boxShadow: {
        soft: "0 20px 60px -30px rgba(12, 17, 16, 0.45)",
        glow: "0 0 0 1px rgba(212, 255, 90, 0.2), 0 20px 50px -30px rgba(212, 255, 90, 0.35)"
      }
    }
  },
  plugins: []
};
