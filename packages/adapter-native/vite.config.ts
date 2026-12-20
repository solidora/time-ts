import packageConfig from "../../vite.packages.treeshake.config.ts";

export default {
  ...packageConfig,
  // oxlint-disable-next-line typescript/no-misused-spread
  pack: { ...packageConfig.pack, entry: ["src/index.ts"] },
};
