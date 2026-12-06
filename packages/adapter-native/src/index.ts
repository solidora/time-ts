/** Native `Date` adapter for Time-Provider's system runtime.
 * @module */
import type { IUtcOnlySystemAdapter } from "@time-provider/core";
import { SystemAdapter } from "./adapter/system.ts";

/** Native `Date` adapter for the system (real time) Time-Provider. UTC only; no external date library dependency. */
export const adapter: IUtcOnlySystemAdapter<Date> = new SystemAdapter();
