import { adapter as systemAdapter } from "@solidora/time-adapter-moment-timezone";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-moment-timezone/deterministic";
import moment from "moment-timezone";
import { runScenario } from "./scenario.ts";

runScenario(systemAdapter, deterministicAdapter, {
  isoString: () => moment.utc().toISOString(),
  toMs: (time) => time.valueOf(),
});
