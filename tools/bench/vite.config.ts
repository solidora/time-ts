import codspeedPlugin from "@codspeed/vitest-plugin";
import { defineConfig } from "vite-plus";

export default defineConfig({
  // Under `codspeed run` (or CodSpeedHQ/action) CodSpeed measures each benchmark; elsewhere the
  // plugin does nothing and Vitest times them itself.
  plugins: [codspeedPlugin()],
  test: {
    benchmark: {
      include: ["bench/**/*.bench.ts"],
    },
    // The CPU simulation runs code many times slower than natively.
    testTimeout: 600_000,
    server: {
      deps: {
        // The packages resolve to packages/*/dist, outside node_modules: load them with Node, as
        // an application does, rather than through Vite's module transform.
        external: [/\/packages\/[^/]+\/dist\//],
      },
    },
  },
});
