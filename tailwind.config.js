/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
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
      n: {
        1: "#FEFEFE",
        2: "#232627",    //dark button hover background
        3: "#141718",    //dark button background
        4: "#FFFFFF",    //dark white text
        5: "#B4B4B4",   //dark light white text
        6: "#444444",   //dark chat border
        7: "#0099FF",   //dark link color
        8: "#6C7275",   //dark link color
    },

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
        "custom-bg-light-gray": "#f0f2f5",
        "custom-bg-deep-gray": "#ECECEC",   //left sidebar item
        "custom-bg-hover-gray": "#F0F2F5", //left sidebar item
        "custom-bg-main-white": "#F9F9F9", //left sidebar bg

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
