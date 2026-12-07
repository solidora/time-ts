/** Day.js adapter for deterministic time provider runtimes.
 * @module */
import type { IDeterministicAdapter } from "@solidora/time/deterministic";
import { DeterministicAdapter } from "./adapter/deterministic-runtimes.ts";
import dayjs from "dayjs";
import type { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc.js";
import timezone from "dayjs/plugin/timezone.js";
dayjs.extend(utc);
dayjs.extend(timezone);

/**
 * Day.js adapter for deterministic (manual/fixed/sequential) time providers.
 * Supports timezones and local time. Use with `createTimeProvider.for(adapter)` from
 * `@solidora/time/deterministic`.
 */
export const adapter: IDeterministicAdapter<Dayjs> = new DeterministicAdapter();
