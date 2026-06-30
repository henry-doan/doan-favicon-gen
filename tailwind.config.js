/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        panel: "var(--panel)",
        ink: "var(--ink)",
        dim: "var(--dim)",
        faint: "var(--faint)",
        line: "var(--line)",
        line2: "var(--line2)",
        accent: "var(--accent)",
        accent2: "var(--accent2)",
        onaccent: "var(--on-accent)",
        ok: "var(--ok)",
        info: "var(--info)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
