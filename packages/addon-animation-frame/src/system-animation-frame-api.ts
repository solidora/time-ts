import type { IAddonHost, IScheduledHandle } from "@solidora/time";
import type { AnimationFrameCallback, IAnimationFrameScheduler } from "./types.ts";

function throwAnimationFrameApiNotSupported(): never {
  throw new Error("Environment does not support Animation frame API (are you in a browser?)");
}

class SystemAnimationFrameHandle implements IScheduledHandle {
  readonly #nativeHandle: number;
  #disposed = false;
  #abortController?: AbortController;

  constructor(nativeHandle: number) {
    this.#nativeHandle = nativeHandle;
  }

  get isDisposed(): boolean {
    return this.#disposed;
  }

  dispose(): void {
    if (this.#disposed) {
      return;
    }
    this.#disposed = true;
    this.#abortController?.abort("Animation frame handle is being disposed");
    cancelAnimationFrame(this.#nativeHandle);
  }

  [Symbol.dispose](): void {
    this.dispose();
  }

  get signal(): AbortSignal {
    if (this.#abortController === undefined) {
      this.#abortController = new AbortController();
      if (this.#disposed) {
        this.#abortController.abort("Animation frame handle is being disposed");
      } else {
        this.#abortController.signal.addEventListener("abort", () => this.dispose());
      }
    }
    return this.#abortController.signal;
  }
}

/**
 * Creates {@link IAnimationFrameScheduler} on the host's native animation frames.
 * @throws If `requestAnimationFrame` or `cancelAnimationFrame` is unsupported.
 */
export function createSystemAnimationFrameApi<TDate>(
  host: IAddonHost<TDate>,
): IAnimationFrameScheduler<TDate> {
  if (typeof requestAnimationFrame !== "function" || typeof cancelAnimationFrame !== "function") {
    throwAnimationFrameApiNotSupported();
  }
  return {
    scheduleFrame: (callback: AnimationFrameCallback) => {
      host.assertIsNotDisposed();
      return new SystemAnimationFrameHandle(
        requestAnimationFrame(callback as FrameRequestCallback),
      );
    },
  };
}
