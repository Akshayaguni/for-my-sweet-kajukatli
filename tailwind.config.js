/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Pacifico", "cursive"],
        script: ["Dancing Script", "cursive"],
        body: ["Poppins", "sans-serif"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" }
        },
        glow: {
          "0%, 100%": { opacity: "0.7" },
          "50%": { opacity: "1" }
        },
        sparkle: {
          "0%": { transform: "scale(0.9)", opacity: "0.6" },
          "50%": { transform: "scale(1.1)", opacity: "1" },
          "100%": { transform: "scale(0.9)", opacity: "0.6" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        glow: "glow 3s ease-in-out infinite",
        sparkle: "sparkle 2.4s ease-in-out infinite"
      },
      backgroundImage: {
        "romantic-gradient": "linear-gradient(135deg, #ff8fab, #ffc2d1, #b75cff, #ffb3c1)",
        "peach-gradient": "linear-gradient(120deg, #ffd6e0, #ffe5d9, #ffc2e2)"
      },
      boxShadow: {
        soft: "0 20px 40px -20px rgba(255, 101, 155, 0.6)",
        glow: "0 0 30px rgba(255, 120, 190, 0.6)"
      }
    }
  },
  plugins: []
};
