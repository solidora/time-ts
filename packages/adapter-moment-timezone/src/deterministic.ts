/** Moment.js + moment-timezone adapter for deterministic Time-Provider runtimes.
 * @module */
import type { IDeterministicAdapter } from "@time-provider/core/deterministic";
import { DeterministicAdapter } from "./adapter/deterministic-runtimes.ts";
import type { Moment } from "moment-timezone";

/**
 * moment-timezone adapter for deterministic (manual/fixed/sequential) Time-Providers.
 * Supports timezones and local time. Use with `createTimeProvider.for(adapter)`.
 */
export const adapter: IDeterministicAdapter<Moment> = new DeterministicAdapter();
