import { describe, expect, test } from "vite-plus/test";
import { build } from "vite-plus";
import { fileURLToPath } from "node:url";

/**
 * Every adapter package, by its directory name under packages/. Each one gets
 * the same two checks below - see fixtures/system-only/<name>.ts and
 * fixtures/deterministic/<name>.ts.
 */
const ADAPTER_PACKAGES = [
  "adapter-dayjs",
  "adapter-luxon",
  "adapter-moment",
  "adapter-moment-timezone",
  "adapter-native",
  "adapter-temporal",
] as const;

/*
 * Names that only exist on the deterministic time providers (DeterministicRuntime and ManualRuntime
 * extend BaseDeterministicRuntime; StayingClock and SequenceClock are their clock strategies).
 * A production bundle that never calls .asArranged()/.asManual() should contain none of them.
 */
const DETERMINISTIC_MARKERS = [
  "BaseDeterministicRuntime",
  "DeterministicRuntime",
  "ManualRuntime",
  "StayingClock",
  "SequenceClock",
  "DeterministicTimings",
];

/*
 * The animation addon (@solidora/time-addon-animation-frame) is never imported by
 * core or by any adapter - a bundle that never imports and `.use()`s it should
 * contain none of its code.
 */
const ANIMATION_ADDON_MARKERS = ["DeterministicAnimationFrameApi", "SystemAnimationFrameHandle"];

/*
 * Like the adapter packages, @solidora/time-addon-animation-frame is itself split
 * into a system entry point and a deterministic entry point - each should
 * only ever pull in its own api class, never the other's.
 */
const SYSTEM_ANIMATION_MARKER = "SystemAnimationFrameHandle";
const DETERMINISTIC_ANIMATION_MARKER = "DeterministicAnimationFrameApi";

/*
 * Same story for @solidora/time-addon-cron: never imported by core or by any adapter, so a bundle
 * that doesn't `.use()` it should carry none of its converter or scheduler.
 */
const CRON_ADDON_MARKERS = ["CronApi", "Invalid cron expression"];

/*
 * Like the animation addon, @solidora/time-addon-idle is split into two distinct api
 * classes, one per entry point - never imported by core or by any adapter, so a bundle that
 * doesn't `.use()` it should carry neither.
 */
const IDLE_ADDON_MARKERS = ["DeterministicIdleApi", "SystemIdleHandle"];
const SYSTEM_IDLE_MARKER = "SystemIdleHandle";
const DETERMINISTIC_IDLE_MARKER = "DeterministicIdleApi";

/*
 * Like @solidora/time-addon-cron, @solidora/time-addon-compat shares one compat api
 * between both entry points - the split that matters is which *runtime* each one drags in.
 */
const COMPAT_ADDON_MARKERS = ["CompatPerformance"];

/*
 * Like @solidora/time-addon-cron, @solidora/time-addon-eta shares one eta api
 * between both entry points - the split that matters is which *runtime* each one drags in.
 */
const ETA_ADDON_MARKERS = ["EtaTrackBuilder"];

/*
 * Every published package ships an ESM and a CJS build. The fixtures import the ESM files; for
 * the CJS run they are rewritten to the matching .cjs files, so each check holds for both.
 */
const FORMATS = ["mjs", "cjs"] as const;

async function bundle(entry: string, format: (typeof FORMATS)[number]): Promise<string> {
  const result = await build({
    // prevent vite-plus from trying to load this package's own vite.config.ts
    configFile: false,
    logLevel: "silent",
    plugins: [
      {
        name: "use-cjs-build",
        transform: (code, id) =>
          format === "cjs" && id.includes("/fixtures/") ? code.replaceAll('.mjs"', '.cjs"') : null,
      },
    ],
    build: {
      write: false,
      minify: false,
      lib: {
        entry: fileURLToPath(new URL(entry, import.meta.url)),
        formats: ["es"],
        fileName: () => "bundle.js",
      },
    },
  });

  const outputs = Array.isArray(result) ? result : [result];
  const first = outputs[0];
  if (!first || !("output" in first)) {
    throw new Error("Expected a build result with an output chunk, got a watcher instead");
  }

  const chunk = first.output.find((item) => item.type === "chunk");
  if (!chunk || chunk.type !== "chunk") {
    throw new Error("Expected build() to produce a JS chunk");
  }
  return chunk.code;
}

describe.each(FORMATS)("tree-shaking of the %s build", (format) => {
  describe.each(ADAPTER_PACKAGES)("%s", (adapterPackage) => {
    test("system-only bundle excludes deterministic runtime code", async () => {
      const code = await bundle(`./fixtures/system-only/${adapterPackage}.ts`, format);
      for (const marker of DETERMINISTIC_MARKERS) {
        expect(code).not.toContain(marker);
      }
    });
    test("deterministic time providers are all included when used", async () => {
      const code = await bundle(`./fixtures/deterministic/${adapterPackage}.ts`, format);
      for (const marker of DETERMINISTIC_MARKERS) {
        expect(code).toContain(marker);
      }
    });
    test("neither fixture pulls in the animation addon - it's never imported", async () => {
      for (const fixture of ["system-only", "deterministic"]) {
        const code = await bundle(`./fixtures/${fixture}/${adapterPackage}.ts`, format);
        for (const marker of ANIMATION_ADDON_MARKERS) {
          expect(code).not.toContain(marker);
        }
      }
    });
  });

  describe("animation addon", () => {
    test("is entirely absent from a bundle that never imports it", async () => {
      const code = await bundle("./fixtures/deterministic/adapter-native.ts", format);
      for (const marker of ANIMATION_ADDON_MARKERS) {
        expect(code).not.toContain(marker);
      }
    });

    test("system entry point includes only the system scheduler, never the deterministic one", async () => {
      const code = await bundle("./fixtures/with-animation-addon/system.ts", format);
      expect(code).toContain(SYSTEM_ANIMATION_MARKER);
      expect(code).not.toContain(DETERMINISTIC_ANIMATION_MARKER);
    });

    test("deterministic entry point includes only the deterministic scheduler, never the system one", async () => {
      const code = await bundle("./fixtures/with-animation-addon/deterministic.ts", format);
      expect(code).toContain(DETERMINISTIC_ANIMATION_MARKER);
      expect(code).not.toContain(SYSTEM_ANIMATION_MARKER);
    });
  });

  describe("cron addon", () => {
    test("is entirely absent from a bundle that never imports it", async () => {
      const code = await bundle("./fixtures/deterministic/adapter-native.ts", format);
      for (const marker of CRON_ADDON_MARKERS) {
        expect(code).not.toContain(marker);
      }
    });

    /*
     * Unlike the animation addon, both cron entry points share one CronApi - the split that
     * matters here is which *runtime* each one drags in, since the converter is the same either way.
     */
    test("system entry point pulls in the cron scheduler but no deterministic runtime", async () => {
      const code = await bundle("./fixtures/with-cron-addon/system.ts", format);
      for (const marker of CRON_ADDON_MARKERS) {
        expect(code).toContain(marker);
      }
      for (const marker of DETERMINISTIC_MARKERS) {
        expect(code).not.toContain(marker);
      }
    });

    test("deterministic entry point pulls in the cron scheduler and the deterministic runtime", async () => {
      const code = await bundle("./fixtures/with-cron-addon/deterministic.ts", format);
      for (const marker of CRON_ADDON_MARKERS) {
        expect(code).toContain(marker);
      }
      expect(code).toContain("ManualRuntime");
    });

    test("neither cron entry point drags in the animation addon", async () => {
      for (const fixture of ["system", "deterministic"]) {
        const code = await bundle(`./fixtures/with-cron-addon/${fixture}.ts`, format);
        for (const marker of ANIMATION_ADDON_MARKERS) {
          expect(code).not.toContain(marker);
        }
      }
    });
  });

  describe("idle addon", () => {
    test("is entirely absent from a bundle that never imports it", async () => {
      const code = await bundle("./fixtures/deterministic/adapter-native.ts", format);
      for (const marker of IDLE_ADDON_MARKERS) {
        expect(code).not.toContain(marker);
      }
    });

    test("system entry point includes only the system scheduler, never the deterministic one", async () => {
      const code = await bundle("./fixtures/with-idle-addon/system.ts", format);
      expect(code).toContain(SYSTEM_IDLE_MARKER);
      expect(code).not.toContain(DETERMINISTIC_IDLE_MARKER);
    });

    test("deterministic entry point includes only the deterministic scheduler, never the system one", async () => {
      const code = await bundle("./fixtures/with-idle-addon/deterministic.ts", format);
      expect(code).toContain(DETERMINISTIC_IDLE_MARKER);
      expect(code).not.toContain(SYSTEM_IDLE_MARKER);
    });

    test("neither idle entry point drags in the animation addon", async () => {
      for (const fixture of ["system", "deterministic"]) {
        const code = await bundle(`./fixtures/with-idle-addon/${fixture}.ts`, format);
        for (const marker of ANIMATION_ADDON_MARKERS) {
          expect(code).not.toContain(marker);
        }
      }
    });
  });

  describe("compat addon", () => {
    test("is entirely absent from a bundle that never imports it", async () => {
      const code = await bundle("./fixtures/deterministic/adapter-native.ts", format);
      for (const marker of COMPAT_ADDON_MARKERS) {
        expect(code).not.toContain(marker);
      }
    });

    /*
     * Unlike the animation/idle addons, both compat entry points share one compat api - the
     * split that matters here is which *runtime* each one drags in.
     */
    test("system entry point pulls in the compat runtime but no deterministic runtime", async () => {
      const code = await bundle("./fixtures/with-compat-addon/system.ts", format);
      for (const marker of COMPAT_ADDON_MARKERS) {
        expect(code).toContain(marker);
      }
      for (const marker of DETERMINISTIC_MARKERS) {
        expect(code).not.toContain(marker);
      }
    });

    test("deterministic entry point pulls in the compat runtime and the deterministic runtime", async () => {
      const code = await bundle("./fixtures/with-compat-addon/deterministic.ts", format);
      for (const marker of COMPAT_ADDON_MARKERS) {
        expect(code).toContain(marker);
      }
      expect(code).toContain("ManualRuntime");
    });

    test("neither compat entry point drags in the animation addon", async () => {
      for (const fixture of ["system", "deterministic"]) {
        const code = await bundle(`./fixtures/with-compat-addon/${fixture}.ts`, format);
        for (const marker of ANIMATION_ADDON_MARKERS) {
          expect(code).not.toContain(marker);
        }
      }
    });
  });

  describe("eta addon", () => {
    test("is entirely absent from a bundle that never imports it", async () => {
      const code = await bundle("./fixtures/deterministic/adapter-native.ts", format);
      for (const marker of ETA_ADDON_MARKERS) {
        expect(code).not.toContain(marker);
      }
    });

    /*
     * Unlike the animation/idle addons, both eta entry points share one eta api - the split
     * that matters here is which *runtime* each one drags in.
     */
    test("system entry point pulls in the eta scheduler but no deterministic runtime", async () => {
      const code = await bundle("./fixtures/with-eta-addon/system.ts", format);
      for (const marker of ETA_ADDON_MARKERS) {
        expect(code).toContain(marker);
      }
      for (const marker of DETERMINISTIC_MARKERS) {
        expect(code).not.toContain(marker);
      }
    });

    test("deterministic entry point pulls in the eta scheduler and the deterministic runtime", async () => {
      const code = await bundle("./fixtures/with-eta-addon/deterministic.ts", format);
      for (const marker of ETA_ADDON_MARKERS) {
        expect(code).toContain(marker);
      }
      expect(code).toContain("ManualRuntime");
    });

    test("neither eta entry point drags in the animation addon", async () => {
      for (const fixture of ["system", "deterministic"]) {
        const code = await bundle(`./fixtures/with-eta-addon/${fixture}.ts`, format);
        for (const marker of ANIMATION_ADDON_MARKERS) {
          expect(code).not.toContain(marker);
        }
      }
    });
  });
});
