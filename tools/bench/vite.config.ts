import codspeedPlugin from "@codspeed/vitest-plugin";
import { defineConfig } from "vite-plus";

export default defineConfig({
  // Measures with CodSpeed under its runner (`codspeed run`, CodSpeedHQ/action); a plain run times
  // the benchmarks with tinybench instead.
  plugins: [codspeedPlugin()],
  test: {
    setupFiles: ["bench/dist-only.ts"],
    // Under the CPU simulation, a benchmark runs far slower than natively.
    testTimeout: 600_000,
    server: {
      deps: {
        // The workspace packages resolve to packages/*/dist, outside node_modules, which the module
        // runner would otherwise transform. Node loads them instead, as it does for a consumer.
        external: [/\/packages\/[^/]+\/dist\//],
      },
    },
  },
});
