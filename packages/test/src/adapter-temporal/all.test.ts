import { describe } from "vite-plus/test";
import { testAll } from "@time-provider/test-shared";
import { adapter as systemAdapter } from "@time-provider/adapter-temporal";
import { adapter as deterministicAdapter } from "@time-provider/adapter-temporal/deterministic";
import { Temporal } from "@js-temporal/polyfill";

/*
 * adapter-temporal assumes a global `Temporal` is already available.
 * Node/Bun don't ship Temporal natively yet, so this seeds it for the monorepo's own test run only
 */
if (!("Temporal" in globalThis)) {
  (globalThis as { Temporal?: unknown }).Temporal = { ...Temporal };
}

describe("adapter-temporal", () => {
  testAll<Temporal.ZonedDateTime>(systemAdapter, deterministicAdapter);
});
