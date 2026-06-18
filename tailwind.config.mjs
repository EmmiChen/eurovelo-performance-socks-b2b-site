/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        ink: "#101417",
        graphite: "#33413d",
        steel: "#6f7d78",
        line: "#dfe7e3",
        mist: "#f4f7f5",
        paper: "#fbfdfb",
        signal: "#18a058",
        cobalt: "#155e75",
        moss: "#3f6b53"
      },
      fontFamily: {
        sans: ["Inter", "Aptos", "Segoe UI", "Arial", "sans-serif"]
      },
      boxShadow: {
        focus: "0 0 0 3px rgba(24,160,88,.22)"
      }
    }
  }
};
