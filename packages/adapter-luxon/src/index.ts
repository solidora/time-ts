/** Luxon adapter for Time-Provider's system runtime.
 * @module */
import type { ISystemAdapter } from "@solidora/time";
import { SystemAdapter } from "./adapter/system.ts";
import { DateTime } from "luxon";

/** Luxon adapter for the system (real time) Time-Provider. Supports timezones and local time. */
export const adapter: ISystemAdapter<DateTime> = new SystemAdapter();
