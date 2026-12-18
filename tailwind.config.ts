import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        page: {
          DEFAULT: "hsl(var(--bg-page))",
          soft: "hsl(var(--bg-page-soft))",
          elevated: "hsl(var(--bg-page-elevated))",
        },
        primary: {
          DEFAULT: "hsl(var(--text-primary))",
          muted: "hsl(var(--text-muted))",
          light: "hsl(var(--text-light))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          light: "hsl(var(--secondary-light))",
          dark: "hsl(var(--secondary-dark))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          light: "hsl(var(--accent-light))",
          dark: "hsl(var(--accent-dark))",
        },
        card: {
          DEFAULT: "hsl(var(--card-bg))",
          border: "hsl(var(--card-border))",
        },
        cream: {
          DEFAULT: "#F5F2EB",
          light: "#FAF8F4",
          dark: "#EBE6DC",
        },
        forest: {
          deep: "#0B1911",
          mid: "#17522E",
          light: "#277A46",
        },
        gold: {
          DEFAULT: "#B8872A",
          light: "#D4A84D",
          dark: "#8B6518",
        },
        sage: {
          DEFAULT: "#6FB892",
          light: "#9CD3B6",
          dark: "#498766",
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        display: "-0.025em",
      },
    },
  },
  plugins: [],
}

export default config
