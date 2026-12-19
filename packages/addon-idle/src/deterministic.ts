/** Deterministic Idle addon; idle callbacks run when explicitly drained.
 * @module */
import type { IDeterministicAddon } from "@solidora/time/deterministic";
import { DeterministicIdleApi } from "./deterministic-idle-api.ts";
import type { WithDeterministicIdleApi } from "./types.ts";

export type {
  IDeterministicIdleApi as IIdleApi,
  IIdleDeadline,
  IIdleRequestOptions,
  WithDeterministicIdleApi as WithIdleApi,
} from "./types.ts";

/**
 * Idle addon for deterministic time providers. Adds `scheduler.idle`, whose callbacks run when
 * drained with `timeProvider.scheduler.idle.drain()`.
 * @returns The addon.
 */
export function addon<TDate>(): IDeterministicAddon<TDate, WithDeterministicIdleApi> {
  return {
    name: "idle",
    attach: (host) => ({ scheduler: { idle: new DeterministicIdleApi(host) } }),
  };
}
export default addon;
