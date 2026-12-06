/** Moment.js + moment-timezone adapter for deterministic time provider runtimes.
 * @module */
import type { IDeterministicAdapter } from "@solidora/time/deterministic";
import { DeterministicAdapter } from "./adapter/deterministic-runtimes.ts";
import type { Moment } from "moment-timezone";

/**
 * moment-timezone adapter for deterministic (manual/fixed/sequential) time providers.
 * Supports timezones and local time. Use with `createTimeProvider.for(adapter)`.
 */
export const adapter: IDeterministicAdapter<Moment> = new DeterministicAdapter();
