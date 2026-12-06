/** Moment.js + moment-timezone adapter for Time-Provider's system runtime.
 * @module */
import type { ISystemAdapter } from "@time-provider/core";
import { SystemAdapter } from "./adapter/system.ts";
import type { Moment } from "moment-timezone";

/**
 * moment-timezone adapter for the system (real time) Time-Provider.
 * Supports timezones and local time. Use with `createTimeProvider.for(adapter)`.
 */
export const adapter: ISystemAdapter<Moment> = new SystemAdapter();
