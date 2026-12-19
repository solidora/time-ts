import { Temporal } from "@js-temporal/polyfill";
import { adapter } from "@solidora/time-adapter-temporal";
import { runScenario } from "./scenario.ts";

// adapter-temporal assumes a global Temporal, which the floor runtimes do not ship.
if (!("Temporal" in globalThis)) (globalThis as { Temporal?: unknown }).Temporal = Temporal;

runScenario(adapter, {
  isoString: () => Temporal.Now.instant().toString(),
  toMs: (time) => time.epochMilliseconds,
});
