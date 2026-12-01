import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://swiadek-dziejow.pl",
  base: "/historia-technologii",
  trailingSlash: "never",
  output: "static",
  compressHTML: true,
  build: {
    format: "file",
    assets: "_astro",
  },
});
