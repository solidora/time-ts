import { adapter } from "@solidora/time-adapter-luxon";
import { DateTime } from "luxon";
import { runScenario } from "./scenario.ts";

runScenario(adapter, {
  isoString: () => DateTime.utc().toString(),
  toMs: (time) => time.toMillis(),
});
