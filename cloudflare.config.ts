import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "abella-old",
    compatibilityDate: "2026-12-11",
    workersDev: false,
    previewUrls: false,
    domains: ["old.abella-prover.org"],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
});
