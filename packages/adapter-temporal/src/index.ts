/** Temporal adapter for Time-Provider's system runtime.
 * @module */
import type { ISystemAdapter } from "@time-provider/core";
import { SystemAdapter } from "./adapter/system.ts";

/** Temporal (`Temporal.ZonedDateTime`) adapter for the system (real time) Time-Provider. Supports timezones and local time. */
export const adapter: ISystemAdapter<Temporal.ZonedDateTime> = new SystemAdapter();
