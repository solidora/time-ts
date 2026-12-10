import codspeedPlugin from "@codspeed/vitest-plugin";
import { defineConfig } from "vite-plus";

/*
  CodSpeed's own suite: run by the CodSpeed GitHub Action (see .github/workflows/codspeed.yml),
  which measures each bench in its CPU simulation and compares it to the default branch.
  Outside that action the plugin stays off and Vitest's own bench runner times it instead.
*/
export default defineConfig({
  root: import.meta.dirname,
  plugins: [codspeedPlugin()],
  test: {
    include: ["*.bench.ts"],
    server: {
      deps: {
        // As in ../vite.config.ts: hand the workspace packages' builds to Node untransformed.
        external: [/\/packages\/[^/]+\/dist\//],
      },
    },
  },
});
