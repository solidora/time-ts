import { adapter as systemAdapter } from "@solidora/time-adapter-luxon";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-luxon/deterministic";
import { DateTime } from "luxon";
import { runScenario } from "./scenario.ts";

runScenario(systemAdapter, deterministicAdapter, {
  isoString: () => DateTime.utc().toString(),
  toMs: (time) => time.toMillis(),
});
