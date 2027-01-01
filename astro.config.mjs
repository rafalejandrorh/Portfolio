import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://portfolio.rafael-riveroh.workers.dev",
  vite: {
    plugins: [tailwindcss()],
    build: {
      assetsInlineLimit: 0,
      cssTarget: ["chrome111", "edge111", "firefox128", "safari16.4", "ios16.4"],
    },
  },
});
