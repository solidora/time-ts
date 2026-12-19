import { adapter } from "@solidora/time-adapter-moment-timezone";
import moment from "moment-timezone";
import { runScenario } from "./scenario.ts";

runScenario(adapter, {
  isoString: () => moment.utc().toISOString(),
  toMs: (time) => time.valueOf(),
});
