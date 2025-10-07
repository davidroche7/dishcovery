import { createVitestConfig } from "./vitest.base";

export default createVitestConfig({
  test: {
    name: "regression",
    include: ["tests/regression/**/*.test.ts", "tests/regression/**/*.test.tsx"],
    reporters: ["default"],
    snapshotFormat: {
      escapeString: true,
      printBasicPrototype: true
    },
    update: process.env.UPDATE_SNAPSHOTS === "true"
  }
});
