/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F7F7F4",
        ink: "#1F2A24",
        line: "#E4E2DC",
        brand: {
          DEFAULT: "#0F6E5F",
          dark: "#0B5347",
          light: "#E4F1EE"
        },
        priority: {
          high: "#B23A48",
          highBg: "#FBEAEC",
          medium: "#B8862B",
          mediumBg: "#FBF2E1",
          low: "#4C7A5E",
          lowBg: "#EAF3EE"
        },
        status: {
          todo: "#6B7280",
          todoBg: "#F1F1EF",
          progress: "#0F6E5F",
          progressBg: "#E4F1EE",
          done: "#3F7A5C",
          doneBg: "#E8F3EC"
        }
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      }
    }
  },
  plugins: []
};
