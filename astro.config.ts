import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  output: "static",
  site: "https://ph-composer.github.io",
  integrations: [sitemap()],
});
