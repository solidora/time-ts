/** Temporal adapter for deterministic time provider runtimes.
 * @module */
import type { IDeterministicAdapter } from "@solidora/time/deterministic";
import { DeterministicAdapter } from "./adapter/deterministic-runtimes.ts";

/** Temporal (`Temporal.ZonedDateTime`) adapter for deterministic (manual/fixed/sequential) time providers. Supports timezones and local time. */
export const adapter: IDeterministicAdapter<Temporal.ZonedDateTime> = new DeterministicAdapter();
