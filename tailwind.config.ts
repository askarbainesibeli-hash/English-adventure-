import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { ink: "#172B4D", mint: "#DDF4E8", sky: "#E7F2FF", cream: "#FAF9F5" } } },
  plugins: []
};
export default config;
