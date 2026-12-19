/** Day.js adapter for @solidora/time.
 * @module */
import { defineAdapter, type IAdapter } from "@solidora/time";
import type { Dayjs } from "dayjs";
import { library } from "./adapter/library.ts";

/**
 * Day.js adapter, for `createTimeProvider.for(adapter)` from `@solidora/time` and
 * `@solidora/time/deterministic` alike. Supports timezones and local time.
 */
export const adapter: IAdapter<Dayjs> = defineAdapter(library);
