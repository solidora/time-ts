/** Day.js adapter for deterministic Time-Provider runtimes.
 * @module */
import type { IDeterministicAdapter } from "@time-provider/core/deterministic";
import { DeterministicAdapter } from "./adapter/deterministic-runtimes.ts";
import dayjs from "dayjs";
import type { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc.js";
import timezone from "dayjs/plugin/timezone.js";
dayjs.extend(utc);
dayjs.extend(timezone);

/**
 * Day.js adapter for deterministic (manual/fixed/sequential) Time-Providers.
 * Supports timezones and local time. Use with `createTimeProvider.for(adapter)` from
 * `@time-provider/core/deterministic`.
 */
export const adapter: IDeterministicAdapter<Dayjs> = new DeterministicAdapter();
