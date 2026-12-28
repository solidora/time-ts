import type { IAddon } from "@solidora/time";
import { createNativeAnimationFrameApi } from "./native-animation-frame-api.ts";
import type { WithAnimationFrameApi } from "./types.ts";

/**
 * Native animation-frame addon. Adds `scheduler.animation` backed by the host's
 * `requestAnimationFrame`/`cancelAnimationFrame`.
 * @returns The addon.
 */
export function addon<TDate>(): IAddon<TDate, WithAnimationFrameApi<TDate>> {
  return {
    name: "animation-frame",
    attach: (host) => ({ scheduler: { animation: createNativeAnimationFrameApi(host) } }),
  };
}
