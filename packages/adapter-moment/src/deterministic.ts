/** Moment.js adapter for @solidora/time's deterministic runtimes.
 * @module */
import type { IUtcOnlyDeterministicAdapter } from "@solidora/time/deterministic";
import { DeterministicAdapter } from "./adapter/deterministic-runtimes.ts";
import type { Moment } from "moment";

/**
 * Moment.js adapter for deterministic (manual/fixed/sequential) time providers.
 * UTC only; use `@solidora/time-adapter-moment-timezone` for timezone/local time support.
 * Use with `createTimeProvider.for(adapter)`.
 */
export const adapter: IUtcOnlyDeterministicAdapter<Moment> = new DeterministicAdapter();
