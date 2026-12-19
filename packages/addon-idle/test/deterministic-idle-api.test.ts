import { describe, expect, test } from "vite-plus/test";
import { toDuration, type IDurationSpec, type IScheduledHandle } from "@solidora/time";
import type { IAddonQueue, IDeterministicAddonHost } from "@solidora/time/deterministic";
import { DeterministicIdleApi } from "../src/deterministic-idle-api.ts";

interface TaggedEntry {
  tag: unknown;
  callback: () => void;
}

function makeHandle(entries: TaggedEntry[], entry: TaggedEntry): IScheduledHandle {
  let disposed = false;
  let abortController: AbortController | undefined;
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    abortController?.abort();
    const index = entries.indexOf(entry);
    if (index >= 0) entries.splice(index, 1);
  };
  return {
    dispose,
    get isDisposed() {
      return disposed;
    },
    [Symbol.dispose]: dispose,
    get signal() {
      if (abortController === undefined) {
        abortController = new AbortController();
        if (disposed) {
          abortController.abort();
        } else {
          abortController.signal.addEventListener("abort", dispose);
        }
      }
      return abortController.signal;
    },
  } as unknown as IScheduledHandle;
}

/*
 * request() schedules on its addon queue and drain() takes out of it - so this fake only needs to
 * model the queue faithfully: scheduling never fires in-line (a far-future delay), and takeOut()
 * removes and returns callbacks oldest first. dispose()ing a handle removes its entry at once,
 * as core's queues do.
 */
function fakeHost(): IDeterministicAddonHost<unknown> & { registeredCount: () => number } {
  const entries: TaggedEntry[] = [];
  const queue: IAddonQueue = {
    schedule(delay: IDurationSpec, callback: () => void): IScheduledHandle {
      // A far-future delay is the one thing request() relies on this fake never doing: firing
      // in-line, the way an already-due (e.g. 0ms) delay normally would.
      expect(toDuration(delay)).toBeGreaterThan(0);
      const entry: TaggedEntry = { tag: queue, callback };
      entries.push(entry);
      return makeHandle(entries, entry);
    },
    get pendingCount() {
      return entries.length;
    },
    takeOut: (maxCount: number) => entries.splice(0, maxCount).map((entry) => entry.callback),
  };
  return {
    registeredCount: () => entries.length,
    createQueue: () => queue,
  } as unknown as IDeterministicAddonHost<unknown> & { registeredCount: () => number };
}

describe("DeterministicIdleApi", () => {
  test("pendingCount counts undrained requests", () => {
    const sut = new DeterministicIdleApi(fakeHost());
    sut.request(() => {});
    const handle = sut.request(() => {});
    expect(sut.pendingCount).toBe(2);
    handle.dispose();
    expect(sut.pendingCount).toBe(1);
  });

  describe("request", () => {
    test("does not run the callback in-line", () => {
      const sut = new DeterministicIdleApi(fakeHost());
      let called = false;
      sut.request(() => (called = true));
      expect(called).toBe(false);
    });

    test("registers a real entry with the runtime immediately", () => {
      const host = fakeHost();
      const sut = new DeterministicIdleApi(host);
      sut.request(() => {});
      expect(host.registeredCount()).toBe(1);
    });

    test("returns the underlying registered handle directly", () => {
      const host = fakeHost();
      const sut = new DeterministicIdleApi(host);
      const handle = sut.request(() => {});
      handle.dispose();
      expect(host.registeredCount()).toBe(0);
    });

    test("disposing the handle prevents the callback from ever running", () => {
      const sut = new DeterministicIdleApi(fakeHost());
      let called = false;
      const handle = sut.request(() => (called = true));
      handle.dispose();
      sut.drain();
      expect(called).toBe(false);
    });

    test("disposing the handle after it already ran is a safe no-op", () => {
      const sut = new DeterministicIdleApi(fakeHost());
      const handle = sut.request(() => {});
      sut.drain();
      expect(() => handle.dispose()).not.toThrow();
      expect(handle.isDisposed).toBe(true);
    });

    test("disposing the handle twice while still pending is a safe no-op", () => {
      const sut = new DeterministicIdleApi(fakeHost());
      const handle = sut.request(() => {});
      handle.dispose();
      expect(() => handle.dispose()).not.toThrow();
      expect(handle.isDisposed).toBe(true);
    });

    test("[Symbol.dispose] disposes the handle, same as dispose()", () => {
      const sut = new DeterministicIdleApi(fakeHost());
      let called = false;
      {
        using handle = sut.request(() => (called = true));
        expect(handle.isDisposed).toBe(false);
      }
      sut.drain();
      expect(called).toBe(false);
    });

    describe("abort signal", () => {
      test("aborting the signal cancels a still-pending request", () => {
        const sut = new DeterministicIdleApi(fakeHost());
        let called = false;
        const handle = sut.request(() => (called = true));
        handle.signal.dispatchEvent(new Event("abort"));
        sut.drain();
        expect(called).toBe(false);
        expect(handle.isDisposed).toBe(true);
      });

      test("reading the signal after dispose returns an already-aborted signal", () => {
        const sut = new DeterministicIdleApi(fakeHost());
        const handle = sut.request(() => {});
        handle.dispose();
        expect(handle.signal.aborted).toBe(true);
      });

      test("reading the signal twice returns the same signal instance", () => {
        const sut = new DeterministicIdleApi(fakeHost());
        const handle = sut.request(() => {});
        expect(handle.signal).toBe(handle.signal);
      });
    });
  });

  describe("drain", () => {
    test("runs a pending request and removes its entry from the runtime", () => {
      const host = fakeHost();
      const sut = new DeterministicIdleApi(host);
      let called = false;
      sut.request(() => (called = true));

      sut.drain();

      expect(called).toBe(true);
      expect(host.registeredCount()).toBe(0);
    });

    test("returns how many requests ran", () => {
      const sut = new DeterministicIdleApi(fakeHost());
      sut.request(() => {});
      sut.request(() => {});
      sut.request(() => {});

      expect(sut.drain()).toBe(3);
    });

    test("runs requests oldest-first", () => {
      const sut = new DeterministicIdleApi(fakeHost());
      const order: number[] = [];
      sut.request(() => order.push(1));
      sut.request(() => order.push(2));
      sut.request(() => order.push(3));

      sut.drain();

      expect(order).toStrictEqual([1, 2, 3]);
    });

    test("a second drain with nothing pending returns 0 and does not throw", () => {
      const sut = new DeterministicIdleApi(fakeHost());
      sut.request(() => {});
      sut.drain();

      expect(() => sut.drain()).not.toThrow();
      expect(sut.drain()).toBe(0);
    });

    test("draining an empty scheduler does not throw", () => {
      const sut = new DeterministicIdleApi(fakeHost());
      expect(() => sut.drain()).not.toThrow();
      expect(sut.drain()).toBe(0);
    });

    describe("maxCount", () => {
      test("runs only maxCount requests, oldest first", () => {
        const sut = new DeterministicIdleApi(fakeHost());
        const order: number[] = [];
        sut.request(() => order.push(1));
        sut.request(() => order.push(2));
        sut.request(() => order.push(3));

        const ran = sut.drain(2);

        expect(ran).toBe(2);
        expect(order).toStrictEqual([1, 2]);
      });

      test("leaves the remainder pending for a later drain", () => {
        const sut = new DeterministicIdleApi(fakeHost());
        const order: number[] = [];
        sut.request(() => order.push(1));
        sut.request(() => order.push(2));
        sut.request(() => order.push(3));

        sut.drain(2);
        sut.drain();

        expect(order).toStrictEqual([1, 2, 3]);
      });

      test("a maxCount larger than what's pending just runs everything", () => {
        const sut = new DeterministicIdleApi(fakeHost());
        sut.request(() => {});
        sut.request(() => {});

        expect(sut.drain(100)).toBe(2);
      });

      test("maxCount of 0 runs nothing", () => {
        const sut = new DeterministicIdleApi(fakeHost());
        let called = false;
        sut.request(() => (called = true));

        expect(sut.drain(0)).toBe(0);
        expect(called).toBe(false);
      });
    });

    test("a request made from inside a draining callback lands on a later drain, not this one", () => {
      // Unlike a pending-list design whose flush loop re-checks what's left after each callback,
      // drain() here takes a fixed snapshot of callbacks up front - a reentrant request() adds a
      // new entry to the runtime's tag list, but that's not part of the snapshot already
      // in flight, so it can only be picked up by a later drain().
      const sut = new DeterministicIdleApi(fakeHost());
      const order: string[] = [];
      sut.request(() => {
        order.push("first");
        sut.request(() => order.push("requested-during-drain"));
      });

      const ran = sut.drain();

      expect(order).toStrictEqual(["first"]);
      expect(ran).toBe(1);

      expect(sut.drain()).toBe(1);
      expect(order).toStrictEqual(["first", "requested-during-drain"]);
    });
  });
});
