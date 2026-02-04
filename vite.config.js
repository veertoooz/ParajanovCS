import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  root: command === "serve" ? "examples" : ".",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/entry.js"),
      },
      output: {
        assetFileNames: "parajanovcs.min.[ext]",
      },
    },
  },
}));
