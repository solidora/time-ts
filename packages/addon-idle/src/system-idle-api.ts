import type { IAddonHost, IScheduledHandle } from "@solidora/time";
import type { IIdleApi, IIdleDeadline, IIdleRequestOptions } from "./types.ts";

type NativeIdleHandle = ReturnType<typeof requestIdleCallback>;

function throwIdleApiNotSupported(): never {
  throw new Error("Environment does not support the Idle Callback API (are you in Safari?)");
}

class SystemIdleHandle implements IScheduledHandle {
  readonly #nativeHandle: NativeIdleHandle;
  #disposed = false;
  #abortController?: AbortController;

  constructor(nativeHandle: NativeIdleHandle) {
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
    this.#abortController?.abort("Idle callback handle is being disposed");
    cancelIdleCallback(this.#nativeHandle);
  }

  [Symbol.dispose](): void {
    this.dispose();
  }

  get signal(): AbortSignal {
    if (this.#abortController === undefined) {
      this.#abortController = new AbortController();
      if (this.#disposed) {
        this.#abortController.abort("Idle callback handle is being disposed");
      } else {
        this.#abortController.signal.addEventListener("abort", () => this.dispose());
      }
    }
    return this.#abortController.signal;
  }
}

/**
 * Creates {@link IIdleApi} on the host's native `requestIdleCallback`/`cancelIdleCallback`.
 * @throws If the host lacks `requestIdleCallback`/`cancelIdleCallback` (e.g. Safari).
 */
export function createSystemIdleApi<TDate>(host: IAddonHost<TDate>): IIdleApi {
  if (typeof requestIdleCallback !== "function" || typeof cancelIdleCallback !== "function") {
    throwIdleApiNotSupported();
  }
  return {
    request: (callback: (deadline: IIdleDeadline) => void, options?: IIdleRequestOptions) => {
      host.assertIsNotDisposed();
      return new SystemIdleHandle(requestIdleCallback(callback, options));
    },
  };
}
