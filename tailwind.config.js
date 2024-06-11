/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        // primary: "#ff5722",
        // secondary: "#4a148c",
        // accent: "#00bcd4",  #181C27

        // Background:
        "custom-black": "#181C27",
        "custom-deep-black": "#13181D",
        "custom-bg-white": "#FFFFFF",
        "custom-light-black": "#1F2937",
        "custom-deep-green": "#132533",
        "custom-bg-blue": "#528CFB",
        "custom-bg-hover-blue": "#2563EB",
        "custom-bg-sky": "#B6E0FF",
        "custom-bg-gray": "#D9D9D9",

        // Text:-
        "custom-text-white": "#FFFFFF",
        "custom-text-black": "#000000",
        "custom-gray": "#6C7080",
        "custom-purple": "#A201FF",
        "custom-green": "#03A66D",
        "custom-light-blue": "#528CFB",
        "custom-light-red": "#FF7F7F",
        "custom-dark-green": "#0090BA",
        
        // Button:-
        "custom-button-black": "#0C0C0C",
        "custom-deep-blue": "#1199FA",
        "custom-button-sky": "#B6E0FF",

        // Border:-
        "custom-border-gray": "#9A9A9A",
        "custom-border-green": "#008561",
        "custom-border-blue": "#1199FA",
        "custom-border-light-blue": "#528CFB",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Georgia", "serif"],
        mono: ["Menlo", "monospace"],
      },
    },
  },
  plugins: [require("daisyui")],
};
