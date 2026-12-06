/** Day.js adapter for Time-Provider's system runtime.
 * @module */
import type { ISystemAdapter } from "@time-provider/core";
import { SystemAdapter } from "./adapter/system.ts";
import dayjs from "dayjs";
import type { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc.js";
import timezone from "dayjs/plugin/timezone.js";
dayjs.extend(utc);
dayjs.extend(timezone);

/** Day.js adapter for the system (real time) Time-Provider. Supports timezones and local time. */
export const adapter: ISystemAdapter<Dayjs> = new SystemAdapter();
