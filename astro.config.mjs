import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://portfolio.wasifali.net",
  trailingSlash: "never",
  server: { allowedHosts: [".wasifali.net"] },
  build: { format: "file", inlineStylesheets: "always" },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
