/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-montserrat)", "sans-serif"],
        heading: ["var(--font-shrikhand)", "cursive"], // Fallback to generic cursive
        ramona: ["Ramona", "cursive"], // Indie font for headings
      },
      colors: {
        cream: "#FFFDD0", // A common hex for cream
        "brand-black": "#000000",
        "psychedelic-blue": "#00FFFF", // Cyan/Electric Blue
        "psychedelic-pink": "#FF00FF", // Magenta/Psychedelic Pink
        "psychedelic-green": "#00FF00", // Lime/Psychedelic Green
        "psychedelic-orange": "#FFA500", // Orange
        "psychedelic-purple": "#8A2BE2", // BlueViolet/Psychedelic Purple
        "psychedelic-turquoise": "#40E0D0", // Turquoise
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
}; 