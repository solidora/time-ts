import { afterEach, beforeEach, describe, expect, test, vi } from "vite-plus/test";
import type { IAddonHost } from "@solidora/time";
import { createSystemIdleApi } from "../src/system-idle-api.ts";

const NOT_SUPPORTED = "Environment does not support the Idle Callback API (are you in Safari?)";

function fakeHost(isDisposed = false): IAddonHost<unknown> {
  return {
    assertIsNotDisposed: () => {
      if (isDisposed) throw new Error("Invalid operation on a disposed runtime");
    },
  } as unknown as IAddonHost<unknown>;
}

const appliedScheduler = () => createSystemIdleApi(fakeHost());

describe("createSystemIdleApi", () => {
  function removeIdleAPI() {
    delete (globalThis as unknown as { requestIdleCallback?: unknown }).requestIdleCallback;
    delete (globalThis as unknown as { cancelIdleCallback?: unknown }).cancelIdleCallback;
  }

  describe("without a native idle callback API (e.g. Safari)", () => {
    afterEach(() => {
      removeIdleAPI();
    });

    test("throws a clear error when both methods are missing", () => {
      removeIdleAPI();
      expect(() => createSystemIdleApi(fakeHost())).toThrow(NOT_SUPPORTED);
    });

    test("throws a clear error when only requestIdleCallback is missing", () => {
      removeIdleAPI();
      globalThis.cancelIdleCallback = () => {};
      expect(() => createSystemIdleApi(fakeHost())).toThrow(NOT_SUPPORTED);
    });

    test("throws a clear error when only cancelIdleCallback is missing", () => {
      removeIdleAPI();
      (globalThis as unknown as { requestIdleCallback: unknown }).requestIdleCallback = () => 0;
      expect(() => createSystemIdleApi(fakeHost())).toThrow(NOT_SUPPORTED);
    });
  });

  describe("with a native idle callback API available", () => {
    let calls = new Map<number, () => void>();
    let nextHandle = 1;
    let lastOptions: unknown;
    beforeEach(() => {
      calls = new Map();
      nextHandle = 1;
      (globalThis as unknown as { requestIdleCallback: unknown }).requestIdleCallback = (
        callback: () => void,
        options?: unknown,
      ) => {
        lastOptions = options;
        const handle = nextHandle++;
        calls.set(handle, callback);
        return handle;
      };
      (globalThis as unknown as { cancelIdleCallback: unknown }).cancelIdleCallback = (
        handle: number,
      ) => {
        calls.delete(handle);
      };
    });
    afterEach(() => {
      removeIdleAPI();
    });

    test("requesting an idle callback on a disposed runtime throws", () => {
      const sut = createSystemIdleApi(fakeHost(true));
      expect(() => sut.request(() => {})).toThrow("Invalid operation on a disposed runtime");
    });

    test("delegates request to the native function", () => {
      const sut = appliedScheduler();
      let called = false;
      sut.request(() => (called = true));
      expect(calls.size).toBe(1);
      [...calls.values()][0]?.();
      expect(called).toBe(true);
    });
    test("passes the request options on to the native function", () => {
      appliedScheduler().request(() => {}, { timeout: 100 });
      expect(lastOptions).toEqual({ timeout: 100 });
    });

    test("disposing the returned handle delegates to the native cancelIdleCallback", () => {
      const sut = appliedScheduler();
      const handle = sut.request(() => {});
      expect(calls.size).toBe(1);
      handle.dispose();
      expect(calls.size).toBe(0);
    });
    test("disposing the returned handle is a no-op the second time", () => {
      const cancel = vi.spyOn(globalThis, "cancelIdleCallback");
      const sut = appliedScheduler();
      const handle = sut.request(() => {});
      handle.dispose();
      expect(() => handle.dispose()).not.toThrow();
      expect(handle.isDisposed).toBe(true);
      expect(cancel).toHaveBeenCalledOnce();
    });
    test("the returned handle hands out the same signal on every read", () => {
      using handle = appliedScheduler().request(() => {});
      expect(handle.signal).toBe(handle.signal);
    });
    test("implicit dispose (using) delegates to the native cancelIdleCallback", () => {
      const sut = appliedScheduler();
      {
        using handle = sut.request(() => {});
        expect(handle.isDisposed).toBe(false);
      }
      expect(calls.size).toBe(0);
    });

    describe("SystemIdleHandle", () => {
      describe("abort", () => {
        test("handle is not aborted by default", () => {
          const sut = appliedScheduler();
          using handle = sut.request(() => {});
          expect(handle.signal.aborted).toBe(false);
        });
        test("handle can be aborted", () => {
          const sut = appliedScheduler();
          using handle = sut.request(() => {});
          handle.signal.dispatchEvent(new Event("abort"));
          expect(handle.signal.aborted).toBe(true);
        });
        test("aborting the signal cancels the native idle callback", () => {
          const sut = appliedScheduler();
          const handle = sut.request(() => {});
          expect(calls.size).toBe(1);
          handle.signal.dispatchEvent(new Event("abort"));
          expect(calls.size).toBe(0);
          expect(handle.isDisposed).toBe(true);
        });
        test("abort does not throw when the handle is already disposed", () => {
          const sut = appliedScheduler();
          const handle = sut.request(() => {});
          handle.dispose();
          expect(() => handle.signal.dispatchEvent(new Event("abort"))).not.toThrow();
          expect(handle.signal.aborted).toBe(true);
        });
        test("the signal is already aborted when read for the first time after dispose", () => {
          const sut = appliedScheduler();
          const handle = sut.request(() => {});
          handle.dispose();
          expect(handle.signal.aborted).toBe(true);
        });
      });
    });
  });
});
