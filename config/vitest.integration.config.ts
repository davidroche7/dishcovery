import { createVitestConfig } from "./vitest.base";

export default createVitestConfig({
  test: {
    name: "integration",
    include: ["tests/integration/**/*.test.ts", "tests/integration/**/*.test.tsx"],
    reporters: ["default"],
    maxThreads: 4,
    minThreads: 1,
    testTimeout: 15000
  }
});
