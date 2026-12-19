import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  // The source lives in source/. The build writes the deployable site to docs/ for GitHub Pages and Netlify.
  root: "source",
  // Relative asset paths work under any prefix, such as a GitHub Pages project path.
  base: "./",
  build: { outDir: "../docs", emptyOutDir: true },
})
