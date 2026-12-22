/**
 * The root tsconfig maps the packages to their src for type-checking. The benchmarks must measure
 * the built dist that is published: fail before measuring anything if a package resolves to
 * anything else, for example after a config change or without a build.
 */
const PACKAGES: Record<string, string> = {
  "@solidora/time": "core/dist/index.mjs",
  "@solidora/time/deterministic": "core/dist/deterministic.mjs",
  "@solidora/time-adapter-dayjs": "adapter-dayjs/dist/index.mjs",
  "@solidora/time-adapter-luxon": "adapter-luxon/dist/index.mjs",
  "@solidora/time-adapter-moment": "adapter-moment/dist/index.mjs",
  "@solidora/time-adapter-moment-timezone": "adapter-moment-timezone/dist/index.mjs",
  "@solidora/time-adapter-native": "adapter-native/dist/index.mjs",
  "@solidora/time-adapter-temporal": "adapter-temporal/dist/index.mjs",
  "@solidora/time-addon-animation-frame/deterministic":
    "addon-animation-frame/dist/deterministic.mjs",
  "@solidora/time-addon-compat/deterministic": "addon-compat/dist/deterministic.mjs",
  "@solidora/time-addon-cron/deterministic": "addon-cron/dist/deterministic.mjs",
  "@solidora/time-addon-eta/deterministic": "addon-eta/dist/deterministic.mjs",
  "@solidora/time-addon-idle/deterministic": "addon-idle/dist/deterministic.mjs",
};

for (const [specifier, distPath] of Object.entries(PACKAGES)) {
  const resolved = (await import(specifier)) as Record<string, unknown>;
  const dist = (await import(
    new URL(`../../../packages/${distPath}`, import.meta.url).href
  )) as Record<string, unknown>;
  // An export compared by identity: a function or an object, never a primitive.
  const name = Object.keys(dist).find((key) => Object(dist[key]) === dist[key]);
  if (name === undefined || resolved[name] !== dist[name]) {
    throw new Error(`${specifier} does not resolve to packages/${distPath}: run vp run build`);
  }
}
