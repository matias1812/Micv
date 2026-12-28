import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://micv-matias-t.vercel.app",
  integrations: [
    tailwind(),
    mdx(),
    sitemap(),
  ],
});
