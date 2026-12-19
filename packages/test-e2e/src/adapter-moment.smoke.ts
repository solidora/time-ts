import { adapter } from "@solidora/time-adapter-moment";
import moment from "moment";
import { runScenario } from "./scenario.ts";

runScenario(adapter, {
  utcOnly: true,
  isoString: () => moment.utc().toISOString(),
  toMs: (time) => time.valueOf(),
});
