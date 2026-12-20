import { adapter } from "@solidora/time-adapter-dayjs";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone.js";
import utc from "dayjs/plugin/utc.js";
import { runScenario } from "./scenario.ts";

dayjs.extend(utc);
dayjs.extend(timezone);

runScenario(adapter, {
  isoString: () => dayjs.utc().toISOString(),
  toMs: (time) => time.valueOf(),
});
