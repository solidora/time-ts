/** Moment.js + moment-timezone adapter for @solidora/time.
 * @module */
import { defineAdapter, type IAdapter } from "@solidora/time";
import type { Moment } from "moment-timezone";
import { library } from "./adapter/library.ts";

/**
 * moment-timezone adapter, for `createTimeProvider.for(adapter)` from `@solidora/time` and
 * `@solidora/time/deterministic` alike. Supports timezones and local time.
 */
export const adapter: IAdapter<Moment> = defineAdapter(library);
