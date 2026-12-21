import type { IDurationSpec, ITimers, TimezoneDefinition } from "@solidora/time";
import { describe, test, expect } from "vite-plus/test";
import {
  testConstructorArgs,
  testLocalNow,
  testWithTimezone,
  testUtcNow,
  testTimestampNow,
  testTimestampNowMatchesLastRead,
  getDeterministicBuilderFor,
} from "./helpers/testHelpers.ts";
import { testRuntime } from "./helpers/testRuntime.ts";
import { testConverter } from "./helpers/testConverter.ts";
import { testMicrotasks } from "./helpers/testMicrotasks.ts";
import { testMonotonicClock, testTimings } from "./helpers/testTimings.ts";
import { testAddonCronFixed } from "./helpers/testCron.ts";
import { runtimesFor, type AnyAdapter } from "./helpers/runtimes.ts";

export function testFixedRuntime<TDate>(
  adapter: AnyAdapter<TDate>,
  parseTimeToUtc: (initialValue: string | number | TDate) => TDate,
  parseTimeToLocal: (initialValue: string | number | TDate) => TDate,
): void {
  const runtimes = runtimesFor(adapter);
  const createFixedRuntime = (timezone: TimezoneDefinition, initialTime: string | number | TDate) =>
    runtimes.createFixedRuntime(timezone, initialTime);

  const createSUT = () => createFixedRuntime("Pacific/Kiritimati", "2026-01-01T00:00:00.000Z");

  testConstructorArgs(
    "createFixedRuntime",
    createSUT,
    (initialTime) => createFixedRuntime("Pacific/Kiritimati", initialTime),
    parseTimeToUtc,
  );

  describe("fixed", () => {
    testRuntime(createSUT, false);
    testLocalNow(adapter.supportsLocalTime, createSUT, () =>
      parseTimeToLocal("2026-01-01T14:00+14:00"),
    );
    testWithTimezone<TDate>(adapter.supportsLocalTime, createSUT);
    testUtcNow(createSUT, () => parseTimeToUtc("2026-01-01T00:00:00.000Z"));
    testTimestampNow(createSUT);
    testTimestampNowMatchesLastRead(createSUT);

    describe("converter", () => {
      testConverter(
        adapter.supportsLocalTime,
        () => createSUT().converter,
        parseTimeToUtc,
        parseTimeToLocal,
      );
    });

    describe("timers", () => {
      // see: https://github.com/solidora/time-ts/issues/277
      const NEVER_FIRES =
        "A fixed clock never fires timers. Use asManual() and move the clock, or withTimeSequence()";
      const schedule: Record<string, (timers: ITimers, delay: IDurationSpec) => unknown> = {
        once: (timers, delay) => timers.once(delay, () => {}),
        every: (timers, delay) => timers.every(delay, () => {}),
        recurring: (timers, delay) => timers.recurring(() => false, delay),
        wait: (timers, delay) => timers.wait(delay),
      };

      test.each(Object.entries(schedule))("%s() throws, even when due now", (_name, start) => {
        const { timers } = createSUT().scheduler;
        expect(() => start(timers, { milliseconds: 0 })).toThrow(NEVER_FIRES);
        expect(() => start(timers, { seconds: 1 })).toThrow(NEVER_FIRES);
        expect(timers.pendingCount).toBe(0);
      });
    });

    describe("microtasks", () => {
      testMicrotasks(createSUT, true);
    });

    describe("monotonic clock", () => {
      testMonotonicClock(createSUT, false);
    });

    describe("timings", () => {
      testTimings(createSUT, false);
    });

    describe("addon-cron", () => {
      testAddonCronFixed(() => getDeterministicBuilderFor(adapter));
    });
  });
}
