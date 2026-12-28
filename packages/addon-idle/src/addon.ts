import type { IAddon } from "@solidora/time";
import { createNativeIdleApi } from "./native-idle-api.ts";
import type { WithIdleApi } from "./types.ts";

/**
 * Native idle addon. Adds `scheduler.idle` backed by the host's
 * `requestIdleCallback`/`cancelIdleCallback`.
 * @returns The addon.
 */
export function addon<TDate>(): IAddon<TDate, WithIdleApi> {
  return {
    name: "idle",
    attach: (host) => ({ scheduler: { idle: createNativeIdleApi(host) } }),
  };
}
