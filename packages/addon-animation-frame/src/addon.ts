import type { IAddon } from "@solidora/time";
import { createSystemAnimationFrameApi } from "./system-animation-frame-api.ts";
import type { WithAnimationFrameApi } from "./types.ts";

/**
 * System animation-frame addon. Adds `scheduler.animation` backed by the host's
 * `requestAnimationFrame`/`cancelAnimationFrame`.
 * @returns The addon.
 */
export function addon<TDate>(): IAddon<TDate, WithAnimationFrameApi<TDate>> {
  return {
    name: "animation-frame",
    attach: (host) => ({ scheduler: { animation: createSystemAnimationFrameApi(host) } }),
  };
}
