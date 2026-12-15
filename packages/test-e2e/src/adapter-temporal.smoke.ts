import { Temporal } from "@js-temporal/polyfill";
import { adapter as systemAdapter } from "@solidora/time-adapter-temporal";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-temporal/deterministic";
import { runScenario } from "./scenario.ts";

// adapter-temporal assumes a global Temporal, which the floor runtimes do not ship.
if (!("Temporal" in globalThis)) (globalThis as { Temporal?: unknown }).Temporal = Temporal;

runScenario(systemAdapter, deterministicAdapter, {
  isoString: () => Temporal.Now.instant().toString(),
  toMs: (time) => time.epochMilliseconds,
});
