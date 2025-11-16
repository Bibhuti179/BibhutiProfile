export default {
  darkMode: 'class',   // <--- enable class-based dark mode
  extract: {
    include: ['src/**/*.{jsx,js,ts,tsx,html}'],
  },
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff6ff",
          500: "#3b82f6",
          600: "#2563eb"
        }
      },
      animation: {
        gradientMove: "gradientMove 6s ease infinite",
      },
      keyframes: {
        gradientMove: {
          "0%": { backgroundPosition: "0% 0%" },
          "50%": { backgroundPosition: "100% 100%" },
          "100%": { backgroundPosition: "0% 0%" },
        }
      }
    }
  }
}
