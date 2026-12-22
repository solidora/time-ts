import codspeedPlugin from "@codspeed/vitest-plugin";
import { defineConfig } from "vite-plus";
import packageConfig from "../../vite.packages.config.ts";

export default defineConfig({
  ...packageConfig,
  // Under `codspeed run` (or CodSpeedHQ/action) CodSpeed measures each benchmark; elsewhere the
  // plugin does nothing and Vitest times them itself.
  plugins: [codspeedPlugin()],
  // The root tsconfig maps the packages to their src: resolve them as an application does.
  resolve: { tsconfigPaths: false },
  run: {
    tasks: {
      // Uncached: a replayed benchmark measures nothing, and the plugin does not detect the
      // CodSpeed runner through the cached task runner.
      bench: { command: "vp test bench --run", cache: false },
    },
  },
  test: {
    benchmark: {
      include: ["src/**/*.bench.ts"],
    },
    setupFiles: ["src/dist-only.ts"],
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
