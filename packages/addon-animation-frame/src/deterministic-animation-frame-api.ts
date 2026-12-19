import type { IScheduledHandle } from "@solidora/time";
import type { IAddonQueue, IDeterministicAddonHost } from "@solidora/time/deterministic";
import type { AnimationFrameCallback, IDeterministicAnimationFrameScheduler } from "./types.ts";

/** {@link IDeterministicAnimationFrameScheduler} with simulated frames on an addon queue. */
// A class: a getter in an object literal makes every runtime survive into the old generation.
export class DeterministicAnimationFrameApi<
  TDate,
> implements IDeterministicAnimationFrameScheduler<TDate> {
  readonly #host: IDeterministicAddonHost<TDate>;
  readonly #queue: IAddonQueue;
  readonly #frameDuration: { readonly milliseconds: number };
  // Bound, so it can be passed around like the native function.
  readonly scheduleFrame: (callback: AnimationFrameCallback) => IScheduledHandle;

  constructor(host: IDeterministicAddonHost<TDate>, hostFramesRate: number) {
    this.#host = host;
    this.#queue = host.createQueue();
    this.#frameDuration = { milliseconds: 1000 / hostFramesRate };
    this.scheduleFrame = this.#scheduleFrame.bind(this);
  }

  get pendingCount(): number {
    return this.#queue.pendingCount;
  }

  #scheduleFrame(callback: AnimationFrameCallback): IScheduledHandle {
    return this.#queue.schedule(this.#frameDuration, () =>
      callback(this.#host.clock.monotonicNow()),
    );
  }
}
