/** Temporal adapter for deterministic Time-Provider runtimes.
 * @module */
import type { IDeterministicAdapter } from "@time-provider/core/deterministic";
import { DeterministicAdapter } from "./adapter/deterministic-runtimes.ts";

/** Temporal (`Temporal.ZonedDateTime`) adapter for deterministic (manual/fixed/sequential) Time-Providers. Supports timezones and local time. */
export const adapter: IDeterministicAdapter<Temporal.ZonedDateTime> = new DeterministicAdapter();
