/** Day.js adapter for @solidora/time's system runtime.
 * @module */
import type { ISystemAdapter } from "@solidora/time";
import { SystemAdapter } from "./adapter/system.ts";
import dayjs from "dayjs";
import type { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc.js";
import timezone from "dayjs/plugin/timezone.js";
dayjs.extend(utc);
dayjs.extend(timezone);

/** Day.js adapter for the system (real time) time provider. Supports timezones and local time. */
export const adapter: ISystemAdapter<Dayjs> = new SystemAdapter();
