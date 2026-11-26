const defaultTheme = require("tailwindcss/defaultTheme");
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        "4xl": "2.5rem",
      },
      colors: {
        obsidian: "#050507",
        surface: "#0C0C10",
        elevated: "#13131A",
        paper: "#FAFAFA",
        ink: "#09090B",
      },
      letterSpacing: {
        display: "-0.04em",
        tighter: "-0.03em",
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", ...defaultTheme.fontFamily.sans],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", ...defaultTheme.fontFamily.mono],
        display: ["Inter", "-apple-system", "BlinkMacSystemFont", ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
};
