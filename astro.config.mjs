import { defineConfig } from "astro/config";

import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://willowy-lolly-2f2f71.netlify.app",
  integrations: [tailwind()],
});
