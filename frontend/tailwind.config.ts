import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // We're defining custom colors in globals.css instead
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