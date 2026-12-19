/** Temporal adapter for @solidora/time.
 * @module */
import { defineAdapter, type IAdapter } from "@solidora/time";
import { library } from "./adapter/library.ts";

/**
 * Temporal (`Temporal.ZonedDateTime`) adapter, for `createTimeProvider.for(adapter)` from
 * `@solidora/time` and `@solidora/time/deterministic` alike. Supports timezones and local time.
 */
export const adapter: IAdapter<Temporal.ZonedDateTime> = defineAdapter(library);
