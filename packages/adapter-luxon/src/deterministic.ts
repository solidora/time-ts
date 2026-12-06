/** Luxon adapter for @solidora/time's deterministic runtimes.
 * @module */
import type { IDeterministicAdapter } from "@solidora/time/deterministic";
import { DeterministicAdapter } from "./adapter/deterministic-runtimes.ts";
import { DateTime } from "luxon";

/** Luxon adapter for deterministic (manual/fixed/sequential) time providers. Supports timezones and local time. */
export const adapter: IDeterministicAdapter<DateTime> = new DeterministicAdapter();
