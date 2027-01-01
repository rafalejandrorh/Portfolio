/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b1016",
        panel: "#121922",
        line: "rgba(232, 237, 242, 0.1)",
        mist: "#9aa8b5",
        accent: "#3ba3d0",
        "accent-strong": "#5bb8de",
      },
      maxWidth: {
        site: "1120px",
      },
      boxShadow: {
        panel: "0 18px 50px rgba(0, 0, 0, 0.28)",
      },
    },
  },
  plugins: [],
};
