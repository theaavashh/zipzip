import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#CB6015",
        black: "#000000",
        dark: "#0A0A0A",
      },
      fontFamily: {
        'title': ['Title-Regular', 'sans-serif'],
        'sans': ['Title-Regular', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;