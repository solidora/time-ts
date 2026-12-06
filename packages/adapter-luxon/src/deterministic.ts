/** Luxon adapter for Time-Provider's deterministic runtimes.
 * @module */
import type { IDeterministicAdapter } from "@time-provider/core/deterministic";
import { DeterministicAdapter } from "./adapter/deterministic-runtimes.ts";
import { DateTime } from "luxon";

/** Luxon adapter for deterministic (manual/fixed/sequential) Time-Providers. Supports timezones and local time. */
export const adapter: IDeterministicAdapter<DateTime> = new DeterministicAdapter();
