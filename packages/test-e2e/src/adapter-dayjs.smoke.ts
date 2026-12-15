import { adapter as systemAdapter } from "@solidora/time-adapter-dayjs";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-dayjs/deterministic";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone.js";
import utc from "dayjs/plugin/utc.js";
import { runScenario } from "./scenario.ts";

dayjs.extend(utc);
dayjs.extend(timezone);

runScenario(systemAdapter, deterministicAdapter, {
  isoString: () => dayjs.utc().toISOString(),
  toMs: (time) => time.valueOf(),
});
