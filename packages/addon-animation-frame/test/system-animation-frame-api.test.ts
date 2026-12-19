import { afterEach, beforeEach, describe, expect, test, vi } from "vite-plus/test";
import type { IAddonHost } from "@solidora/time";
import { createSystemAnimationFrameApi } from "../src/system-animation-frame-api.ts";

describe("createSystemAnimationFrameApi", () => {
  function removeAnimationFrameAPI() {
    delete (globalThis as unknown as { requestAnimationFrame?: unknown }).requestAnimationFrame;
    delete (globalThis as unknown as { cancelAnimationFrame?: unknown }).cancelAnimationFrame;
  }

  function fakeHost(isDisposed = false): IAddonHost<unknown> {
    return {
      assertIsNotDisposed: () => {
        if (isDisposed) throw new Error("Invalid operation on a disposed runtime");
      },
    } as unknown as IAddonHost<unknown>;
  }

  describe("without a native animation-frame API (e.g. plain Node.js)", () => {
    describe("missing all methods", () => {
      beforeEach(() => {
        removeAnimationFrameAPI();
      });

      test("throws a clear error when missing API", () => {
        expect(() => createSystemAnimationFrameApi(fakeHost())).toThrow(
          "Environment does not support Animation frame API (are you in a browser?)",
        );
      });
      describe("missing requestAnimationFrame method", () => {
        beforeEach(() => {
          removeAnimationFrameAPI();
          globalThis.cancelAnimationFrame = () => {};
        });
        afterEach(() => {
          removeAnimationFrameAPI();
        });
        test("throws a clear error when missing API", () => {
          expect(() => createSystemAnimationFrameApi(fakeHost())).toThrow(
            "Environment does not support Animation frame API (are you in a browser?)",
          );
        });
      });
      describe("missing cancelAnimationFrame method", () => {
        beforeEach(() => {
          removeAnimationFrameAPI();
          globalThis.requestAnimationFrame = (_callback: FrameRequestCallback): number => 0;
        });
        afterEach(() => {
          removeAnimationFrameAPI();
        });
        test("throws a clear error when missing API", () => {
          expect(() => createSystemAnimationFrameApi(fakeHost())).toThrow(
            "Environment does not support Animation frame API (are you in a browser?)",
          );
        });
      });
    });
  });

  describe("with a native requestAnimationFrame available", () => {
    let calls = new Map<number, () => void>();
    let nextHandle = 1;
    beforeEach(() => {
      calls = new Map();
      nextHandle = 1;
      (globalThis as unknown as { requestAnimationFrame: unknown }).requestAnimationFrame = (
        callback: () => void,
      ) => {
        const handle = nextHandle++;
        calls.set(handle, callback);
        return handle;
      };
      (globalThis as unknown as { cancelAnimationFrame: unknown }).cancelAnimationFrame = (
        handle: number,
      ) => {
        calls.delete(handle);
      };
    });
    afterEach(() => {
      removeAnimationFrameAPI();
    });

    test("scheduling a frame on a disposed runtime throws", () => {
      const sut = createSystemAnimationFrameApi(fakeHost(true));
      expect(() => sut.scheduleFrame(() => {})).toThrow("Invalid operation on a disposed runtime");
    });

    describe("SystemAnimationFrameHandle", () => {
      describe("dispose", () => {
        test("dispose is idempotent", () => {
          const sut = createSystemAnimationFrameApi(fakeHost());
          const handle = sut.scheduleFrame(() => {});
          handle.dispose();
          handle.dispose();
          handle.dispose();
          handle.dispose();
          expect(handle.isDisposed).toBe(true);
        });
        test("isDisposed is true when the handle has been disposed", () => {
          const sut = createSystemAnimationFrameApi(fakeHost());
          const handle = sut.scheduleFrame(() => {});
          handle.dispose();
          expect(handle.isDisposed).toBe(true);
        });
        test("isDisposed is false when the handle has not yet been disposed", () => {
          const sut = createSystemAnimationFrameApi(fakeHost());
          using handle = sut.scheduleFrame(() => {});
          expect(handle.isDisposed).toBe(false);
        });
      });
      describe("abort", () => {
        test("handle is not aborted by default", () => {
          const sut = createSystemAnimationFrameApi(fakeHost());
          using handle = sut.scheduleFrame(() => {});
          expect(handle.signal.aborted).toBe(false);
        });
        test("handle can be aborted", () => {
          const sut = createSystemAnimationFrameApi(fakeHost());
          using handle = sut.scheduleFrame(() => {});
          handle.signal.dispatchEvent(new Event("abort"));
          expect(handle.signal.aborted).toBe(true);
        });
        test("abort does not throws when the handle is being disposed", () => {
          const sut = createSystemAnimationFrameApi(fakeHost());
          using handle = sut.scheduleFrame(() => {});
          handle.dispose();
          handle.signal.dispatchEvent(new Event("abort"));
          expect(handle.signal.aborted).toBe(true);
        });
      });
    });

    test("delegates requestAnimationFrame to the native function", () => {
      const sut = createSystemAnimationFrameApi(fakeHost());
      let called = false;
      sut.scheduleFrame(() => (called = true));
      expect(calls.size).toBe(1);
      [...calls.values()][0]?.();
      expect(called).toBe(true);
    });
    test("disposing handle delegates cancelAnimationFrame to the native function, once", () => {
      const cancel = vi.spyOn(globalThis, "cancelAnimationFrame");
      const sut = createSystemAnimationFrameApi(fakeHost());
      const handle = sut.scheduleFrame(() => {});
      handle.dispose();
      handle.dispose();
      expect(cancel).toHaveBeenCalledExactlyOnceWith(1);
    });
    test("implicit dispose of a handle cancels its native frame", () => {
      const sut = createSystemAnimationFrameApi(fakeHost());
      {
        using _handle = sut.scheduleFrame(() => {});
      }
      expect(calls.size).toBe(0);
    });
    test("a handle hands out the same signal on every read", () => {
      const sut = createSystemAnimationFrameApi(fakeHost());
      using handle = sut.scheduleFrame(() => {});
      expect(handle.signal).toBe(handle.signal);
    });
  });
});
