/** Moment.js adapter for @solidora/time's system runtime.
 * @module */
import type { IUtcOnlySystemAdapter } from "@solidora/time";
import { SystemAdapter } from "./adapter/system.ts";
import type { Moment } from "moment";

/** Moment.js adapter for the system (real time) time provider. UTC only; use
 * `@solidora/time-adapter-moment-timezone` for timezone/local time support.
 * Use with `createTimeProvider.for(adapter)`.
 */
export const adapter: IUtcOnlySystemAdapter<Moment> = new SystemAdapter();
