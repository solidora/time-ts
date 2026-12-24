import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    ignorePatterns: [
      "dist/**",
      "**/CHANGELOG.md",
      "**/.vitepress/cache/**",
      "packages/*/deno.json",
      // release-please rewrites its manifest in its own compact style.
      ".release-please-manifest.json",
    ],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
    // The playground installs the published packages on its own, so its imports don't resolve here.
    ignorePatterns: ["dist/**", "**/.vitepress/cache/**", "**/ts-floor/**", "playground/**"],
  },
  run: {
    cache: true,
    tasks: {
      check: {
        command: "vp check && vp run -r check",
        cache: { input: [{ auto: true }, "!coverage/**"] },
      },
      mutation: {
        command:
          "fallow mutation packages/core/src packages/addon-animation-frame/src packages/addon-compat/src packages/addon-cron/src packages/addon-eta/src packages/addon-idle/src packages/adapter-dayjs/src packages/adapter-luxon/src packages/adapter-moment/src packages/adapter-moment-timezone/src packages/adapter-native/src packages/adapter-temporal/src --format json -o reports/mutation/fallow.json",
        cache: false,
      },
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    reporters: ["default", "junit"],
    outputFile: "test-report.junit.xml",
    include: ["packages/**/*.test.ts"],
    passWithNoTests: false,
    coverage: {
      provider: "v8",
      reporter: ["json", "text", "lcov"],
      clean: true,
      reportsDirectory: "coverage",
      exclude: ["index.ts", "**/test-shared/**", "**/test-e2e/**", "**/dist/**", "polyfills.ts"],
      thresholds: {
        lines: 100,
        functions: 100,
        branches: 100,
        statements: 100,
      },
    },
  },
});
