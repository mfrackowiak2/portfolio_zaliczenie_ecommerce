import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#011f48",
        "on-primary": "#ffffff",
        "primary-container": "#1c355e",
        "on-primary-container": "#879ece",
        "primary-fixed": "#d7e2ff",
        "primary-fixed-dim": "#afc7f8",
        "on-primary-fixed": "#001b3f",
        "on-primary-fixed-variant": "#2f4771",

        secondary: "#7a591a",
        "on-secondary": "#ffffff",
        "secondary-container": "#fed086",
        "on-secondary-container": "#785719",
        "secondary-fixed": "#ffdeab",
        "secondary-fixed-dim": "#ecc077",
        "on-secondary-fixed": "#281900",
        "on-secondary-fixed-variant": "#5f4102",

        tertiary: "#1e2122",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#333637",
        "on-tertiary-container": "#9d9fa0",
        "tertiary-fixed": "#e1e3e4",
        "tertiary-fixed-dim": "#c5c7c8",
        "on-tertiary-fixed": "#191c1d",
        "on-tertiary-fixed-variant": "#454748",

        surface: "#fcf9f8",
        "surface-dim": "#dcd9d9",
        "surface-bright": "#fcf9f8",
        "surface-variant": "#e4e2e1",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f6f3f2",
        "surface-container": "#f0eded",
        "surface-container-high": "#eae7e7",
        "surface-container-highest": "#e4e2e1",

        background: "#fcf9f8",
        "on-background": "#1b1c1c",
        outline: "#74777f",
        "outline-variant": "#c4c6d0",
        error: "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
      },
      fontFamily: {
        display: ["var(--font-playfair-display)", "Playfair Display", "serif"],
        body: ["var(--font-plus-jakarta-sans)", "Plus Jakarta Sans", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["64px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-lg-mobile": ["40px", { lineHeight: "1.2" }],
        "headline-md": ["48px", { lineHeight: "1.2" }],
        "headline-sm": ["32px", { lineHeight: "1.3" }],
        "stats-number": ["56px", { lineHeight: "1.0" }],
        "body-lg": ["18px", { lineHeight: "1.6" }],
        "body-md": ["16px", { lineHeight: "1.6" }],
        "label-caps": ["12px", { lineHeight: "1.0", letterSpacing: "0.1em" }],
      },
      borderRadius: {
        DEFAULT: "8px",
        xl: "24px",
      },
      spacing: {
        "section-desktop": "120px",
        "section-mobile": "64px",
        "bento-gap": "16px",
      },
    },
  },
  plugins: [],
};
export default config;
