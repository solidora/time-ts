/** Moment.js + moment-timezone adapter for @solidora/time's system runtime.
 * @module */
import type { ISystemAdapter } from "@solidora/time";
import { SystemAdapter } from "./adapter/system.ts";
import type { Moment } from "moment-timezone";

/**
 * moment-timezone adapter for the system (real time) time provider.
 * Supports timezones and local time. Use with `createTimeProvider.for(adapter)`.
 */
export const adapter: ISystemAdapter<Moment> = new SystemAdapter();
