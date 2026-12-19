/** Deterministic Animation Frame addon.
 * @module */
import type { IDeterministicAddon } from "@solidora/time/deterministic";
import { DeterministicAnimationFrameApi } from "./deterministic-animation-frame-api.ts";
import type { WithDeterministicAnimationFrameApi } from "./types.ts";

export type {
  AnimationFrameCallback,
  IDeterministicAnimationFrameScheduler as IAnimationFrameApi,
  WithDeterministicAnimationFrameApi as WithAnimationFrameApi,
} from "./types.ts";

/** Options of the deterministic animation-frame addon. */
export interface IAnimationFrameOptions {
  /** Simulated display refresh rate in Hz; defaults to `60`. */
  readonly hostFramesRate?: number;
}

/**
 * Deterministic animation-frame addon. Adds `scheduler.animation`, whose frames fire every
 * `1000 / hostFramesRate` milliseconds of the clock.
 * @param options The options.
 * @returns The addon.
 * @throws If `hostFramesRate` is not a positive number.
 */
export function addon<TDate>(
  options?: IAnimationFrameOptions,
): IDeterministicAddon<TDate, WithDeterministicAnimationFrameApi<TDate>> {
  const hostFramesRate = options?.hostFramesRate ?? 60;
  if (!(hostFramesRate > 0)) {
    throw new Error(`Invalid host frame rate (value was "${String(hostFramesRate)}")`);
  }
  return {
    name: "animation-frame",
    attach: (host) => ({
      scheduler: { animation: new DeterministicAnimationFrameApi<TDate>(host, hostFramesRate) },
    }),
  };
}
export default addon;
