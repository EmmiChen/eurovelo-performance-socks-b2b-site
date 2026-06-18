import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://emmichen.github.io",
  base: "/eurovelo-performance-socks-b2b-site",
  integrations: [react(), tailwind({ applyBaseStyles: false }), sitemap()],
});
