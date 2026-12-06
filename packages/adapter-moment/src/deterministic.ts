/** Moment.js adapter for Time-Provider's deterministic runtimes.
 * @module */
import type { IUtcOnlyDeterministicAdapter } from "@time-provider/core/deterministic";
import { DeterministicAdapter } from "./adapter/deterministic-runtimes.ts";
import type { Moment } from "moment";

/**
 * Moment.js adapter for deterministic (manual/fixed/sequential) Time-Providers.
 * UTC only; use `@time-provider/adapter-moment-timezone` for timezone/local time support.
 * Use with `createTimeProvider.for(adapter)`.
 */
export const adapter: IUtcOnlyDeterministicAdapter<Moment> = new DeterministicAdapter();
