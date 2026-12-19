/** Luxon adapter for @solidora/time.
 * @module */
import { defineAdapter, type IAdapter } from "@solidora/time";
import type { DateTime } from "luxon";
import { library } from "./adapter/library.ts";

/**
 * Luxon adapter, for `createTimeProvider.for(adapter)` from `@solidora/time` and
 * `@solidora/time/deterministic` alike. Supports timezones and local time.
 */
export const adapter: IAdapter<DateTime> = defineAdapter(library);
