import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "pink-mist": "#F7DAE7",
        bubblegum: "#E2B4C1",
        "cherry-soda": "#D38C9D",
        "ruby-petals": "#A55166",
        lavanda: "#B8A9E8",
        cream: "#FAF6F2",
        ink: "#2E2530",
      },
      fontFamily: {
        script: ["Playfair Display", "Georgia", "serif"],
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Poppins", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
};

export default config;
