import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { alias } from "./config/aliases";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias
  },
  server: {
    port: 5173,
    strictPort: true,
    host: "0.0.0.0"
  },
  preview: {
    port: 4173,
    strictPort: true,
    host: "0.0.0.0"
  }
});
