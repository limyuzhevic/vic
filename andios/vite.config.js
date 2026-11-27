import { defineConfig } from "vite";

// andios is a static three.js player. Nothing fancy — keep it light, like the graphics.
export default defineConfig({
  base: "./",
  server: { port: 5173, open: true },
  build: { target: "es2020", outDir: "dist" },
});