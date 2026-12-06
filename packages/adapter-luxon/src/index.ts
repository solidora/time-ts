/** Luxon adapter for @solidora/time's system runtime.
 * @module */
import type { ISystemAdapter } from "@solidora/time";
import { SystemAdapter } from "./adapter/system.ts";
import { DateTime } from "luxon";

/** Luxon adapter for the system (real time) time provider. Supports timezones and local time. */
export const adapter: ISystemAdapter<DateTime> = new SystemAdapter();
