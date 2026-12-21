import type { IScheduledHandle } from "@solidora/time";
import type { IAddonQueue, IDeterministicAddonHost } from "@solidora/time/deterministic";
import type { IDeterministicIdleApi, IIdleDeadline, IIdleRequestOptions } from "./types.ts";

/** Delay of a pending idle callback: never reached in a normal test, so only drain() runs it. */
const FAR_FUTURE_DELAY = { days: 365 * 100 };

const IDLE_DEADLINE: IIdleDeadline = Object.freeze({ didTimeout: false, timeRemaining: () => 50 });
const TIMED_OUT_DEADLINE: IIdleDeadline = Object.freeze({
  didTimeout: true,
  timeRemaining: () => 0,
});

/**
 * {@link IDeterministicIdleApi} on an addon queue: `request()` queues a far-future entry,
 * `drain(maxCount?)` takes out and runs up to `maxCount`, oldest first.
 */
// A class: a getter in an object literal makes every runtime survive into the old generation.
export class DeterministicIdleApi<TDate> implements IDeterministicIdleApi {
  readonly #host: IDeterministicAddonHost<TDate>;
  readonly #queue: IAddonQueue;

  constructor(host: IDeterministicAddonHost<TDate>) {
    this.#host = host;
    this.#queue = host.createQueue();
    // Bound, so they can be passed around like the native functions.
    this.request = this.request.bind(this);
    this.drain = this.drain.bind(this);
  }

  get pendingCount(): number {
    return this.#queue.pendingCount;
  }

  request(
    callback: (deadline: IIdleDeadline) => void,
    options?: IIdleRequestOptions,
  ): IScheduledHandle {
    let timeoutHandle: IScheduledHandle | undefined;
    const handle = this.#queue.schedule(FAR_FUTURE_DELAY, () => {
      timeoutHandle?.dispose();
      callback(IDLE_DEADLINE);
    });
    const timeout = options?.timeout ?? 0;
    if (timeout > 0) {
      const onTimeout = () => {
        handle.dispose();
        callback(TIMED_OUT_DEADLINE);
      };
      timeoutHandle = this.#scheduleTimeout(timeout, onTimeout, handle);
    }
    return handle;
  }

  /** Schedules `request`'s timeout; a clock that refuses timers leaves no request behind. */
  #scheduleTimeout(
    milliseconds: number,
    onTimeout: () => void,
    request: IScheduledHandle,
  ): IScheduledHandle {
    try {
      return this.#host.timers.once({ milliseconds }, onTimeout, { signal: request.signal });
    } catch (error) {
      request.dispose();
      throw error;
    }
  }

  drain(maxCount: number = Number.POSITIVE_INFINITY): number {
    const callbacks = this.#queue.takeOut(maxCount);
    for (const callback of callbacks) callback();
    return callbacks.length;
  }
}
