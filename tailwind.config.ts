import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: "rgb(var(--rgb-forest) / <alpha-value>)",
        "forest-dark": "rgb(var(--rgb-forest-dark) / <alpha-value>)",
        "deep-forest": "rgb(var(--rgb-deep-forest) / <alpha-value>)",
        "natural-white": "rgb(var(--rgb-natural-white) / <alpha-value>)",
        leaf: "rgb(var(--rgb-leaf) / <alpha-value>)",
        "leaf-hover": "rgb(var(--rgb-leaf-hover) / <alpha-value>)",
        mint: "rgb(var(--rgb-mint) / <alpha-value>)",
        "card-white": "rgb(var(--rgb-card-white) / <alpha-value>)",
        "earth-beige": "rgb(var(--rgb-earth-beige) / <alpha-value>)",
        "earth-sand": "rgb(var(--rgb-earth-sand) / <alpha-value>)",
        "charcoal-green": "rgb(var(--rgb-charcoal-green) / <alpha-value>)",
        "muted-green": "rgb(var(--rgb-muted-green) / <alpha-value>)",
        "border-moss": "rgb(var(--rgb-border-moss) / <alpha-value>)",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
