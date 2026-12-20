import type { IAddon } from "@solidora/time";
import { createSystemIdleApi } from "./system-idle-api.ts";
import type { WithIdleApi } from "./types.ts";

/**
 * System idle addon. Adds `scheduler.idle` backed by the host's
 * `requestIdleCallback`/`cancelIdleCallback`.
 * @returns The addon.
 */
export function addon<TDate>(): IAddon<TDate, WithIdleApi> {
  return {
    name: "idle",
    attach: (host) => ({ scheduler: { idle: createSystemIdleApi(host) } }),
  };
}
