import { mergeConfig, defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { alias } from "./aliases";
import { resolveFromRoot } from "./aliases";

export const sharedTestConfig = defineConfig({
  plugins: [react()],
  resolve: {
    alias
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: [resolveFromRoot("tests/setupTests.ts")],
    css: true
  }
});

export const createVitestConfig = (overrides: Parameters<typeof defineConfig>[0]) =>
  mergeConfig(sharedTestConfig, defineConfig(overrides));
