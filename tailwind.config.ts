import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      primary: '#0C0C0C',//black
      warm: '#F8F4E1',//white
      warmOrange:"#FF7D29",
      warmDark: "#E65C19",
      warmLight:"#FEFDED",
      // ...
    },
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",        
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;
