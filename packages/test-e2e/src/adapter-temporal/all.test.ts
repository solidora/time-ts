import { describe } from "vite-plus/test";
import { adapter as systemAdapter } from "@solidora/time-adapter-temporal";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-temporal/deterministic";
import { E2eHelper } from "../e2e-helper.ts";
import { Temporal } from "@js-temporal/polyfill";

/*
 * adapter-temporal assumes a global `Temporal`.
 * Shim it for Node because it don't ship it natively yet.
 */
if (!("Temporal" in globalThis)) {
  (globalThis as { Temporal?: unknown }).Temporal = Temporal;
}

describe("e2e temporal", () => {
  E2eHelper.e2eTests(
    systemAdapter,
    deterministicAdapter,
    () => Temporal.Now.instant().toString(),
    (time) => time.toString(),
    (time) => time.epochMilliseconds,
  );
});
