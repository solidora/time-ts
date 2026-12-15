import { adapter as systemAdapter } from "@solidora/time-adapter-moment";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-moment/deterministic";
import moment from "moment";
import { runScenario } from "./scenario.ts";

runScenario(systemAdapter, deterministicAdapter, {
  utcOnly: true,
  isoString: () => moment.utc().toISOString(),
  toMs: (time) => time.valueOf(),
});
