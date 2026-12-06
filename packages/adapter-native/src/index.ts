/** Native `Date` adapter for @solidora/time's system runtime.
 * @module */
import type { IUtcOnlySystemAdapter } from "@solidora/time";
import { SystemAdapter } from "./adapter/system.ts";

/** Native `Date` adapter for the system (real time) time provider. UTC only; no external date library dependency. */
export const adapter: IUtcOnlySystemAdapter<Date> = new SystemAdapter();
