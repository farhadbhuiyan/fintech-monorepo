import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL("../../", import.meta.url));

export default defineConfig({
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: [`${rootDir}/vitest.setup.ts`],
    isolate: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
    },
  },
});
