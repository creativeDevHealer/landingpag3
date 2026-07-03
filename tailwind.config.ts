import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-discovery)", "Discovery_Fs", "Assistant", "sans-serif"],
      },
      colors: {
        "dp-blue": "#0088ff",
        "dp-blue-bright": "#0180f5",
        "dp-blue-light": "#72aaff",
        "dp-navy": "#0b242d",
        "dp-navy-deep": "#06171d",
        "dp-ink": "#0e2a33",
        "dp-black": "#1d1d1d",
        "dp-blue-50": "#e6f3ff",
        "dp-blue-100": "#e2f2ff",
        "dp-border": "#f0f0f0",
        "dp-neutral-300": "#ebeff6",
        "dp-grey": "#838383",
        "dp-grey-secondary": "#8c8c8c",
      },
      boxShadow: {
        mockup: "0 42px 25.7px 0 rgba(0,0,0,0.05)",
        card: "0 4px 24px 0 rgba(13,38,76,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
