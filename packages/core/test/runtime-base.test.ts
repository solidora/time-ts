import { afterEach, beforeEach, describe, expect, test, vi } from "vite-plus/test";
import { DefaultCalendarScheme } from "../src/calendar/default-calendar-scheme.ts";
import { TimeInputValidator } from "../src/runtimes/runtime-base.ts";
import { SystemRuntime } from "../src/runtimes/system-runtime.ts";
import type { ICalendarScheme, IDateLibrary } from "../src/types/types.ts";
import { asEpochMilliseconds } from "../src/helpers/branded-types.ts";

const library: IDateLibrary<unknown> = {
  utcNow: () => 0,
  localNow: () => 0,
  timestampNow: () => asEpochMilliseconds(),
  utcFromTimestamp: (timestamp) => timestamp,
  localFromTimestamp: (_timezone, timestamp) => timestamp,
  toTimestamp: () => asEpochMilliseconds(),
  addYears: (time) => time,
  addMonths: (time) => time,
};

class FakeRuntime extends SystemRuntime<unknown> {
  constructor(dateLibrary: IDateLibrary<unknown> = library) {
    super("Etc/UTC", dateLibrary);
  }
}

describe("TimeInputValidator", () => {
  describe("assertValid", () => {
    test.each([undefined, null, Number.NaN, "", "   "])(
      "throws for %s",
      (invalidValue: unknown) => {
        expect(() => TimeInputValidator.assertValid(invalidValue as string)).toThrow();
      },
    );

    test.each([0, -1, 1, "x", "0", {}])("does not throw for %s", (validValue: unknown) => {
      expect(() => TimeInputValidator.assertValid(validValue as string)).not.toThrow();
    });
  });
});

describe("BaseRuntime calendar", () => {
  test("falls back to the shared default when the library doesn't provide one", () => {
    const sut = new FakeRuntime();
    expect(sut.calendarScheme).toBeInstanceOf(DefaultCalendarScheme);
    expect(sut.calendarScheme.daysPerWeek()).toBe(7);
  });

  test("resolves the calendar scheme once, so every read returns the same instance", () => {
    const sut = new FakeRuntime();
    expect(sut.calendarScheme).toBe(sut.calendarScheme);
  });

  test("a library that provides no calendar scheme doesn't get one written back onto it", () => {
    // The fallback belongs to the runtime, not the library - libraries are typically shared
    // adapter objects, so a runtime must not mutate one just by being constructed.
    const own = { ...library };
    new FakeRuntime(own);
    expect(own.calendarScheme).toBeUndefined();
  });

  test("returns the library's own calendar scheme when it provides one", () => {
    const custom: ICalendarScheme<unknown> = new DefaultCalendarScheme(library);
    const sut = new FakeRuntime({ ...library, calendarScheme: custom });
    expect(sut.calendarScheme).toBe(custom);
  });
});

describe("BaseRuntime Timers wait", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });
  test("aze", async () => {
    const sut = new FakeRuntime();

    const waitPromise = sut.wait({ milliseconds: 1000 });

    await vi.advanceTimersByTimeAsync(999);

    // The promise is still pending.
    let resolved = false;
    void waitPromise.then(() => {
      resolved = true;
    });

    await Promise.resolve();
    expect(resolved).toBe(false);

    await vi.advanceTimersByTimeAsync(1);

    await expect(waitPromise).resolves.toBeUndefined();
  });
});

describe("BaseRuntime disposal", () => {
  test("disposes each registered addon once, however many times the runtime is disposed", () => {
    const sut = new FakeRuntime();
    const addon = { dispose: vi.fn() };
    sut.registerAddon(addon as never);

    sut.dispose();
    sut.dispose();

    expect(addon.dispose).toHaveBeenCalledOnce();
  });

  test("hands out the same signal on every read", () => {
    const sut = new FakeRuntime();
    expect(sut.signal).toBe(sut.signal);
  });

  test("disposes a timer when its options signal aborts", () => {
    vi.useFakeTimers();
    try {
      const sut = new FakeRuntime();
      const controller = new AbortController();
      const handle = sut.once({ milliseconds: 10 }, () => {}, { signal: controller.signal });

      controller.abort();

      expect(handle.isDisposed).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });
});
