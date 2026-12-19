/** Moment.js adapter for @solidora/time.
 * @module */
import { defineUtcOnlyAdapter, type IUtcOnlyAdapter } from "@solidora/time";
import type { Moment } from "moment";
import { library } from "./adapter/library.ts";

/**
 * Moment.js adapter, for `createTimeProvider.for(adapter)` from `@solidora/time` and
 * `@solidora/time/deterministic` alike. UTC only; use `@solidora/time-adapter-moment-timezone`
 * for timezone/local time support.
 */
export const adapter: IUtcOnlyAdapter<Moment> = defineUtcOnlyAdapter(library);
