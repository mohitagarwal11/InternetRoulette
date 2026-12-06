import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";

const rootFile = (file) => new URL(`./${file}`, import.meta.url);

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "extension-manifest",
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "manifest.json",
          source: readFileSync(rootFile("manifest.json")),
        });
      },
    },
  ],

  base: "./",

  build: {
    rollupOptions: {
      input: {
        popup: rootFile("popup.html").pathname,
      },
      output: {
        entryFileNames: "[name].js",
      },
    },
  },
});
