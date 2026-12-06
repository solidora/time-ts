/** Native `Date` adapter for deterministic Time-Provider runtimes.
 * @module */
import type { IUtcOnlyDeterministicAdapter } from "@time-provider/core/deterministic";
import { DeterministicAdapter } from "./adapter/deterministic-runtimes.ts";

/**
 * Native `Date` adapter for deterministic (manual/fixed/sequential) Time-Providers.
 * UTC only; no external date library dependency. Use with `createTimeProvider.for(adapter)`.
 */
export const adapter: IUtcOnlyDeterministicAdapter<Date> = new DeterministicAdapter();
