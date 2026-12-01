import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "base" debe coincidir con el nombre del repo para GitHub Pages.
export default defineConfig({
  base: "/portafolio/",
  plugins: [react()],
});
