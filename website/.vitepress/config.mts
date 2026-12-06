import { defineConfig } from "vitepress";
import { sampleTimings } from "./sample-timings.ts";

export default defineConfig({
  title: "Time-Provider",
  description: "Solid clock. Own time. Better tests.",
  lang: "en-US",
  base: "/time-ts/",
  cleanUrls: true,
  lastUpdated: true,
  sitemap: { hostname: "https://solidora.github.io/time-ts/" },
  vite: {
    plugins: [sampleTimings()],
    build: {
      chunkSizeWarningLimit: 1200,
    },
  },
  head: [
    [
      "link",
      {
        rel: "icon",
        href: "/time-ts/favicon-light.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: light)",
      },
    ],
    [
      "link",
      {
        rel: "icon",
        href: "/time-ts/favicon-dark.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    ["meta", { name: "theme-color", content: "#0f766e" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: "Time-Provider" }],
    ["meta", { property: "og:title", content: "Time-Provider — Time is a dependency" }],
    [
      "meta",
      {
        property: "og:description",
        content:
          "Make time an explicit, injectable dependency. Four clock strategies, deterministic timers, bring-your-own date library.",
      },
    ],
  ],
  themeConfig: {
    logo: { light: "/logo-light.svg", dark: "/logo-dark.svg" },
    search: { provider: "local" },
    socialLinks: [{ icon: "github", link: "https://github.com/solidora/time-ts" }],
    editLink: {
      pattern: "https://github.com/solidora/time-ts/edit/main/website/:path",
      text: "Edit this page on GitHub",
    },
    nav: [
      { text: "Guide", link: "/guide/" },
      { text: "Playground", link: "/playground" },
      { text: "Adapters", link: "/adapters/" },
      { text: "Addons", link: "/addons/" },
      { text: "API", link: "/api/" },
      {
        text: "Links",
        items: [
          { text: "NPM", link: "https://www.npmjs.com/package/@time-provider/core" },
          { text: "JSR", link: "https://jsr.io/@time-provider/core" },
          { text: "GitHub", link: "https://github.com/solidora/time-ts" },
          {
            text: "Changelog",
            link: "https://github.com/solidora/time-ts/blob/main/CHANGELOG.md",
          },
          {
            text: "Architecture",
            link: "https://github.com/solidora/time-ts/blob/main/ARCHITECTURE.md",
          },
          {
            text: "Contributing",
            link: "https://github.com/solidora/time-ts/blob/main/CONTRIBUTING.md",
          },
          {
            text: "Benchmark",
            link: "https://github.com/solidora/time-ts/blob/main/BENCHMARK.md",
          },
        ],
      },
    ],
    sidebar: [
      {
        text: "Introduction",
        collapsed: true,
        items: [
          { text: "What is Time-Provider", link: "/guide/" },
          { text: "Install", link: "/guide/install" },
          { text: "Quick Start", link: "/guide/quick-start" },
          { text: "Mental Model", link: "/guide/mental-model" },
        ],
      },
      {
        text: "Clock Strategies",
        collapsed: true,
        items: [
          { text: "Overview", link: "/guide/clock-strategies" },
          { text: "System Clock", link: "/guide/system-clock" },
          { text: "Fixed Clock", link: "/guide/fixed-clock" },
          { text: "Manual Clock", link: "/guide/manual-clock" },
          { text: "Sequential Clock", link: "/guide/sequential-clock" },
          { text: "Moving the Clock", link: "/guide/moving-the-clock" },
        ],
      },
      {
        text: "Concepts",
        collapsed: true,
        items: [
          { text: "Deterministic Scheduler", link: "/guide/timers" },
          { text: "Microtasks", link: "/guide/microtasks" },
          { text: "Timings", link: "/guide/timings" },
          { text: "Timezones & Local Time", link: "/guide/timezones" },
          { text: "Testing With Time-Provider", link: "/guide/testing" },
        ],
      },
      {
        text: "Dependency Injection",
        collapsed: true,
        items: [
          { text: "Overview", link: "/dependency-injection/" },
          { text: "With NestJS", link: "/dependency-injection/nestjs" },
          { text: "With Angular", link: "/dependency-injection/angular" },
          { text: "With InversifyJS", link: "/dependency-injection/inversify" },
          { text: "With tsyringe", link: "/dependency-injection/tsyringe" },
          { text: "With TypeDI", link: "/dependency-injection/typedi" },
          { text: "With Awilix", link: "/dependency-injection/awilix" },
          { text: "With typed-inject", link: "/dependency-injection/typed-inject" },
        ],
      },
      {
        text: "Other Test Frameworks",
        collapsed: true,
        items: [
          { text: "Compared to Sinon", link: "/guide/vs-sinon" },
          { text: "Compared to Jest", link: "/guide/vs-jest" },
        ],
      },
      {
        text: "Migration",
        collapsed: true,
        items: [
          { text: "1. Swap the Globals", link: "/migration/" },
          { text: "2. Use the Time-Provider API", link: "/migration/time-provider-api" },
          { text: "3. Inject the Time-Provider", link: "/migration/injection" },
        ],
      },
      {
        text: "Adapters",
        collapsed: true,
        items: [
          { text: "Overview", link: "/adapters/" },
          { text: "Native Date", link: "/adapters/native" },
          { text: "Day.js", link: "/adapters/dayjs" },
          { text: "Luxon", link: "/adapters/luxon" },
          { text: "Moment.js", link: "/adapters/moment" },
          { text: "Moment.js + moment-timezone", link: "/adapters/moment-timezone" },
          { text: "Temporal", link: "/adapters/temporal" },
          { text: "Writing a Custom Adapter", link: "/adapters/custom" },
        ],
      },
      {
        text: "Addons (Extensions)",
        collapsed: true,
        items: [
          { text: "Overview", link: "/addons/" },
          { text: "Animation Frames", link: "/addons/animation-frame" },
          { text: "Cron Schedules", link: "/addons/cron" },
          { text: "ETA Estimates", link: "/addons/eta" },
          { text: "Idle Callbacks", link: "/addons/idle" },
          { text: "Compatibility Layer", link: "/addons/compat" },
          { text: "Writing a Custom Addon", link: "/addons/custom" },
        ],
      },
      {
        text: "API Reference",
        collapsed: true,
        items: [
          { text: "createTimeProvider", link: "/api/" },
          { text: "ITimeProvider", link: "/api/time-provider" },
          { text: "IClock", link: "/api/clock" },
          { text: "IConverter", link: "/api/converter" },
          { text: "IScheduler", link: "/api/scheduler" },
          { text: "IMicrotasks", link: "/api/microtasks" },
          { text: "ITimings", link: "/api/timings" },
        ],
      },
    ],
  },
});
