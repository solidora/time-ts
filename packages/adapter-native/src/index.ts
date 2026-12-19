/** Native `Date` adapter for @solidora/time.
 * @module */
import { defineUtcOnlyAdapter, type IUtcOnlyAdapter } from "@solidora/time";
import { library } from "./adapter/library.ts";

/**
 * Native `Date` adapter, for `createTimeProvider.for(adapter)` from `@solidora/time` and
 * `@solidora/time/deterministic` alike. UTC only; no external date library dependency.
 */
export const adapter: IUtcOnlyAdapter<Date> = defineUtcOnlyAdapter(library);
