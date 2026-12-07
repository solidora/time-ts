/** Native `Date` adapter for deterministic time provider runtimes.
 * @module */
import type { IUtcOnlyDeterministicAdapter } from "@solidora/time/deterministic";
import { DeterministicAdapter } from "./adapter/deterministic-runtimes.ts";

/**
 * Native `Date` adapter for deterministic (manual/fixed/sequential) time providers.
 * UTC only; no external date library dependency. Use with `createTimeProvider.for(adapter)`.
 */
export const adapter: IUtcOnlyDeterministicAdapter<Date> = new DeterministicAdapter();
