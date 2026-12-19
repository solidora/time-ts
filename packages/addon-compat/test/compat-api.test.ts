import { describe, expect, test } from "vite-plus/test";
import {
  toInstant,
  toMonotonic,
  type EpochMilliseconds,
  type IDurationSpec,
  type IMicrotasks,
  type IAddonHost,
  type IScheduledHandle,
  type ITimingEntry,
  type ITimers,
} from "@solidora/time";
import { addon } from "../src/addon.ts";
import { compatAliases, createCompatApi } from "../src/compat-api.ts";
import { addon as deterministicAddon } from "../src/deterministic.ts";
import type { ICompatApi } from "../src/types.ts";

type ScheduledCall = {
  method: "once" | "every";
  durationSpec: IDurationSpec;
  callback: () => unknown;
  handle: IScheduledHandle;
};

type FakeHost = IAddonHost<unknown> & {
  timers: ITimers;
  microtasks: IMicrotasks;
  queuedMicrotasks: (() => void)[];
  calls: ScheduledCall[];
  performanceCalls: { method: string; args: unknown[] }[];
  monotonicOrigin: EpochMilliseconds;
  entries: ITimingEntry[];
};

function fakeHost(): FakeHost {
  const calls: ScheduledCall[] = [];
  const queuedMicrotasks: (() => void)[] = [];
  const performanceCalls: { method: string; args: unknown[] }[] = [];
  const record =
    (method: ScheduledCall["method"]) => (durationSpec: IDurationSpec, callback: () => unknown) => {
      let disposed = false;
      const handle = {
        dispose: () => {
          disposed = true;
        },
        get isDisposed() {
          return disposed;
        },
      } as unknown as IScheduledHandle;
      calls.push({ method, durationSpec, callback, handle });
      return handle;
    };
  const track =
    <TResult>(method: string, result: TResult) =>
    (...args: unknown[]): TResult => {
      performanceCalls.push({ method, args });
      return result;
    };
  const runtime = {
    calls,
    queuedMicrotasks,
    performanceCalls,
    monotonicOrigin: toInstant({ milliseconds: 1000 }),
    entries: [],
    timers: {
      once: record("once"),
      every: record("every"),
      recurring() {
        throw new Error("not used by the compat addon");
      },
      wait() {
        throw new Error("not used by the compat addon");
      },
    },
    microtasks: {
      queue: (callback: () => void) => queuedMicrotasks.push(callback),
    },
    clock: {
      monotonicNow: track("monotonicNow", toMonotonic({ milliseconds: 42 })),
      get monotonicOrigin() {
        return runtime.monotonicOrigin;
      },
    },
    timings: {
      entries: () => runtime.entries,
      mark: track("mark", { name: "mark" } as never),
      measure: track("measure", { name: "measure" } as never),
      clear: track("clear", undefined),
    },
  } as unknown as FakeHost;
  return runtime;
}

function composed(readsHostTimeline = false): {
  runtime: FakeHost;
  compat: ICompatApi<unknown>;
} {
  const runtime = fakeHost();
  return { runtime, compat: createCompatApi(runtime, readsHostTimeline) };
}

describe("createCompatApi", () => {
  describe("addon facade", () => {
    test("the timer members sit flat, the performance ones under performance", () => {
      const { compat } = composed();
      expect(Object.keys(compat).toSorted()).toEqual(
        [
          "clearInterval",
          "clearTimeout",
          "performance",
          "queueMicrotask",
          "setInterval",
          "setTimeout",
        ].toSorted(),
      );
      expect(Object.keys(compat.performance).toSorted()).toEqual(
        [
          "clearMarks",
          "clearMeasures",
          "getEntries",
          "getEntriesByName",
          "getEntriesByType",
          "mark",
          "measure",
          "now",
        ].toSorted(),
      );
      // A prototype getter, as on the native performance object.
      expect("timeOrigin" in compat.performance).toBe(true);
    });
  });

  describe("timers", () => {
    test("setTimeout schedules a single run through the runtime's timers", () => {
      const { runtime, compat } = composed();
      let runs = 0;
      compat.setTimeout(() => runs++, 500);
      expect(runtime.calls[0]).toMatchObject({
        method: "once",
        durationSpec: { milliseconds: 500 },
      });
      runtime.calls[0]!.callback();
      expect(runs).toBe(1);
    });

    test("setInterval schedules a repeating run through the runtime's timers", () => {
      const { runtime, compat } = composed();
      compat.setInterval(() => {}, 250);
      expect(runtime.calls[0]).toMatchObject({
        method: "every",
        durationSpec: { milliseconds: 250 },
      });
    });

    test("an omitted delay is scheduled as 0", () => {
      const { runtime, compat } = composed();
      compat.setTimeout(() => {});
      compat.setInterval(() => {});
      expect(runtime.calls.map((call) => call.durationSpec)).toEqual([
        { milliseconds: 0 },
        { milliseconds: 0 },
      ]);
    });

    test.each([
      [
        "setTimeout",
        (compat: ICompatApi<unknown>, callback: (a: number, b: string) => void) =>
          compat.setTimeout(callback, 10, 1, "two"),
      ],
      [
        "setInterval",
        (compat: ICompatApi<unknown>, callback: (a: number, b: string) => void) =>
          compat.setInterval(callback, 10, 1, "two"),
      ],
    ] as const)("%s forwards the extra arguments to the callback", (_, schedule) => {
      const { runtime, compat } = composed();
      const received: unknown[] = [];
      schedule(compat, (a, b) => received.push(a, b));
      runtime.calls[0]!.callback();
      expect(received).toEqual([1, "two"]);
    });

    test.each([
      ["clearTimeout", (compat: ICompatApi<unknown>) => compat.setTimeout(() => {})],
      ["clearInterval", (compat: ICompatApi<unknown>) => compat.setInterval(() => {})],
    ] as const)("%s disposes the handle it is given", (clearMethod, schedule) => {
      const { compat } = composed();
      const handle = schedule(compat);
      compat[clearMethod](handle);
      expect(handle.isDisposed).toBe(true);
    });
  });

  describe("microtasks", () => {
    test("queueMicrotask queues through the runtime's microtasks", () => {
      const { runtime, compat } = composed();
      const callback = () => {};
      compat.queueMicrotask(callback);
      expect(runtime.queuedMicrotasks).toEqual([callback]);
    });
  });

  describe("performance", () => {
    test.each([
      ["monotonicNow", (compat: ICompatApi<unknown>) => compat.performance.now(), []],
      ["mark", (compat: ICompatApi<unknown>) => compat.performance.mark("a"), ["a", undefined]],
      [
        "measure",
        (compat: ICompatApi<unknown>) => compat.performance.measure("a"),
        ["a", { start: undefined, end: undefined }],
      ],
      [
        "measure",
        (compat: ICompatApi<unknown>) => compat.performance.measure("a", "b"),
        ["a", { start: "b", end: undefined }],
      ],
      [
        "measure",
        (compat: ICompatApi<unknown>) => compat.performance.measure("a", "b", "c"),
        ["a", { start: "b", end: "c" }],
      ],
      [
        "measure",
        (compat: ICompatApi<unknown>) => compat.performance.measure("a", undefined, "c"),
        ["a", { start: undefined, end: "c" }],
      ],
      [
        "measure",
        (compat: ICompatApi<unknown>) => compat.performance.measure("a", { end: "b" }),
        ["a", { end: "b" }],
      ],
      [
        "clear",
        (compat: ICompatApi<unknown>) => compat.performance.clearMarks("a"),
        [{ kind: "mark", name: "a" }],
      ],
      [
        "clear",
        (compat: ICompatApi<unknown>) => compat.performance.clearMeasures(),
        [{ kind: "measure", name: undefined }],
      ],
    ] as const)("%s is called on the runtime (%#)", (method, call, args) => {
      const { runtime, compat } = composed();
      call(compat);
      expect(runtime.performanceCalls).toEqual([{ method, args }]);
    });

    test("timeOrigin is read from the runtime on every access, not captured once", () => {
      const { runtime, compat } = composed();
      expect(compat.performance.timeOrigin).toBe(1000);
      runtime.monotonicOrigin = toInstant({ milliseconds: 2000 });
      expect(compat.performance.timeOrigin).toBe(2000);
    });

    describe("on the runtime's timings", () => {
      const entry = (name: string, entryType: "mark" | "measure") =>
        ({ name, entryType }) as ITimingEntry;
      const withEntries = () => {
        const { runtime, compat } = composed();
        runtime.entries = [entry("a", "mark"), entry("a", "measure"), entry("b", "mark")];
        return compat;
      };

      test("getEntries lists the runtime's entries", () => {
        expect(withEntries().performance.getEntries()).toHaveLength(3);
      });

      test("getEntriesByName filters by name, then by type", () => {
        const compat = withEntries();
        expect(compat.performance.getEntriesByName("a")).toHaveLength(2);
        expect(compat.performance.getEntriesByName("a", "measure")).toEqual([
          entry("a", "measure"),
        ]);
      });

      test("getEntriesByType filters by type", () => {
        expect(withEntries().performance.getEntriesByType("mark")).toEqual([
          entry("a", "mark"),
          entry("b", "mark"),
        ]);
      });
    });

    describe("on the host timeline", () => {
      test("the getEntries readers list what the host recorded", () => {
        const { compat } = composed(true);
        performance.mark("compat-host-mark");
        try {
          expect(compat.performance.getEntries()).toContainEqual(
            expect.objectContaining({ name: "compat-host-mark" }),
          );
          expect(compat.performance.getEntriesByName("compat-host-mark", "mark")).toHaveLength(1);
          expect(compat.performance.getEntriesByType("mark")).toContainEqual(
            expect.objectContaining({ name: "compat-host-mark" }),
          );
        } finally {
          performance.clearMarks("compat-host-mark");
        }
      });

      test("without performance.getEntries, the readers list the runtime's timings", () => {
        // Deno before 2.4 hands npm packages a performance object without it.
        const original = Object.getOwnPropertyDescriptor(performance, "getEntries");
        Object.defineProperty(performance, "getEntries", { value: undefined, configurable: true });
        try {
          const { compat, runtime } = composed(true);
          runtime.entries = [{ name: "runtime-mark", entryType: "mark" } as ITimingEntry];
          expect(compat.performance.getEntries()).toEqual(runtime.entries);
          expect(compat.performance.getEntriesByType("mark")).toEqual(runtime.entries);
        } finally {
          if (original) Object.defineProperty(performance, "getEntries", original);
          else delete (performance as { getEntries?: unknown }).getEntries;
        }
      });
    });
  });

  describe("addons", () => {
    const entry = { name: "runtime-mark", entryType: "mark" } as ITimingEntry;

    test.each([addon, deterministicAddon])("are named compat", (sut) => {
      expect(sut().name).toBe("compat");
    });

    test("the system addon reads the host timeline", () => {
      const host = fakeHost();
      host.entries = [entry];
      expect(addon().attach(host).compat.performance.getEntries()).not.toContain(entry);
    });

    test("the deterministic addon reads the provider's timings", () => {
      const host = fakeHost();
      host.entries = [entry];
      expect(deterministicAddon().attach(host).compat.performance.getEntries()).toEqual([entry]);
    });
  });
});

describe("compatAliases", () => {
  const request = () => ({}) as IScheduledHandle;
  const scheduleFrame = () => ({}) as IScheduledHandle;

  test("adds nothing without the idle and animation-frame addons", () => {
    expect(compatAliases({ scheduler: {} })).toBeUndefined();
    expect(compatAliases({})).toBeUndefined();
  });

  test("aliases the idle addon's request", () => {
    expect(compatAliases({ scheduler: { idle: { request } } })).toStrictEqual({
      compat: { requestIdleCallback: request, cancelIdleCallback: expect.any(Function) },
    });
  });

  test("aliases the animation-frame addon's scheduleFrame", () => {
    expect(compatAliases({ scheduler: { animation: { scheduleFrame } } })).toStrictEqual({
      compat: { requestAnimationFrame: scheduleFrame, cancelAnimationFrame: expect.any(Function) },
    });
  });

  test("aliases both when both are there", () => {
    const aliases = compatAliases({
      scheduler: { idle: { request }, animation: { scheduleFrame } },
    });
    expect(Object.keys((aliases as { compat: object }).compat)).toEqual([
      "requestIdleCallback",
      "cancelIdleCallback",
      "requestAnimationFrame",
      "cancelAnimationFrame",
    ]);
  });

  test("the cancel aliases dispose the handle they are given", () => {
    const { compat } = compatAliases({
      scheduler: { idle: { request }, animation: { scheduleFrame } },
    }) as {
      compat: Record<"cancelIdleCallback" | "cancelAnimationFrame", (handle: object) => void>;
    };
    let disposed = 0;
    const handle = { dispose: () => disposed++ };
    compat.cancelIdleCallback(handle);
    compat.cancelAnimationFrame(handle);
    expect(disposed).toBe(2);
  });
});
