import { defineConfig } from "astro/config";

import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://portfolio.rafael-riveroh.workers.dev",
  integrations: [tailwind()],
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
