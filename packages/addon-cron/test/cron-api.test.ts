import { describe, expect, test } from "vite-plus/test";
import {
  DefaultCalendarScheme,
  type IScheduledHandle,
  type ITimers,
  type ICalendarSchemeDates,
  toInstant,
  type IDurationSpec,
  asEpochMilliseconds,
  type IDefaultCalendarScheme,
  type EpochMilliseconds,
  type IAddonHost,
} from "@solidora/time";
import { computeNextOccurrence, parseCronExpression } from "../src/cron-parser.ts";
import { CronApi } from "../src/cron-api.ts";

/*
 * CronApi works purely in epoch milliseconds here too - see cron-parser.test.ts's identity
 * converter/default adapter note.
 */
const identityDates: ICalendarSchemeDates<number> = {
  toTimestamp: (time) => toInstant({ milliseconds: time }),
  utcFromTimestamp: (timestamp) => timestamp,
};
const defaultCalendarScheme = new DefaultCalendarScheme(identityDates);

function fakeHost(
  timezoneDelegate: () => string,
  timestampNowDelegate: () => EpochMilliseconds,
): {
  clock: {
    timestampNow: () => EpochMilliseconds;
    timezone: string;
  };
  timestampNow: () => EpochMilliseconds;
  timers: ITimers;
  recurring: { callback: () => IDurationSpec | false; initialDelay?: IDurationSpec }[];
  cleared: IScheduledHandle[];
  calendarScheme: IDefaultCalendarScheme<unknown>;
} {
  const recurring: { callback: () => IDurationSpec | false; initialDelay?: IDurationSpec }[] = [];
  const cleared: IScheduledHandle[] = [];
  const handle = {
    kind: 2,
    isDisposed: false,
    [Symbol.dispose]: () => {
      cleared.push(handle);
    },
    dispose: () => {
      cleared.push(handle);
    },
  } as unknown as IScheduledHandle;
  return {
    recurring,
    cleared,
    get calendarScheme() {
      return defaultCalendarScheme;
    },
    timestampNow: timestampNowDelegate,
    get clock() {
      return { timestampNow: timestampNowDelegate, timezone: timezoneDelegate() };
    },
    timers: {
      once() {
        throw new Error("not used by CronApi");
      },
      every() {
        throw new Error("not used by CronApi");
      },
      recurring(callback, initialDelay) {
        recurring.push({ callback, initialDelay });
        return handle;
      },
      wait() {
        throw new Error("not used by CronApi");
      },
    },
  };
}

describe("CronApi", () => {
  test("schedule() parses the expression eagerly, before ever touching the timers", () => {
    const host = fakeHost(
      () => "Etc/UTC",
      () => asEpochMilliseconds(),
    );
    const sut = new CronApi(host as unknown as IAddonHost<unknown>);
    expect(() => sut.schedule("not a cron expression", () => {})).toThrow(
      /Invalid cron expression/,
    );
    expect(host.recurring).toHaveLength(0);
  });

  test("schedule() arms recurring with the delay to the first matching occurrence", () => {
    const now = toInstant({ milliseconds: Date.UTC(2024, 0, 1, 10, 30, 0) });
    const host = fakeHost(
      () => "Etc/UTC",
      () => now,
    );
    const sut = new CronApi(host as unknown as IAddonHost<unknown>);

    sut.schedule("* * * * *", () => {});
    expect(host.recurring).toHaveLength(1);
    expect(host.recurring[0]?.initialDelay?.milliseconds).toBe(
      Date.UTC(2024, 0, 1, 10, 31, 0) - now,
    );
  });

  test("the recurring callback runs the user callback, then re-derives the next delay", () => {
    let now = toInstant({ milliseconds: Date.UTC(2024, 0, 1, 10, 30, 0) });
    const host = fakeHost(
      () => "Etc/UTC",
      () => now,
    );
    const sut = new CronApi(host as unknown as IAddonHost<unknown>);
    const runs: number[] = [];
    sut.schedule("* * * * *", () => runs.push(now));

    now = toInstant({ milliseconds: Date.UTC(2024, 0, 1, 10, 31, 0) });
    const nextDelay = host.recurring[0]?.callback();
    expect(runs).toEqual([now]);
    expect((nextDelay as IDurationSpec).milliseconds).toBe(60_000);
  });

  test.each<[string, number, number, number]>([
    ["forward past several occurrences runs once, then continues from now", 12, 1, 60_000],
    ["backward runs nothing and waits for the due occurrence", 10, 0, 31 * 60_000],
  ])("a wake after a wall step %s", (_label, wakeHour, expectedRuns, expectedDelay) => {
    let now = toInstant({ milliseconds: Date.UTC(2024, 0, 1, 10, 30, 0) });
    const host = fakeHost(
      () => "Etc/UTC",
      () => now,
    );
    const sut = new CronApi(host as unknown as IAddonHost<unknown>);
    let runs = 0;
    sut.schedule("* * * * *", () => runs++);

    now = toInstant({ milliseconds: Date.UTC(2024, 0, 1, wakeHour, 0, 0) });
    const nextDelay = host.recurring[0]?.callback();
    expect(runs).toBe(expectedRuns);
    expect((nextDelay as IDurationSpec).milliseconds).toBe(expectedDelay);
  });

  test("chains through consecutive occurrences", () => {
    let now = toInstant({ milliseconds: Date.UTC(2024, 0, 1, 0, 0, 0) });
    const host = fakeHost(
      () => "Etc/UTC",
      () => now,
    );
    const sut = new CronApi(host as unknown as IAddonHost<unknown>);
    sut.schedule("0 9,10,11 * * *", () => {});

    expect(host.recurring[0]?.initialDelay?.milliseconds).toBe(Date.UTC(2024, 0, 1, 9, 0, 0) - now);
    const wakeAt = (hour: number) => {
      now = toInstant({ milliseconds: Date.UTC(2024, 0, 1, hour, 0, 0) });
      return (host.recurring[0]!.callback() as IDurationSpec).milliseconds;
    };
    expect(wakeAt(9)).toBe(60 * 60_000);
    expect(wakeAt(10)).toBe(60 * 60_000);
    expect(wakeAt(11)).toBe(22 * 60 * 60_000);
  });

  test("a throwing callback propagates to the timers, rather than being caught and re-reported by cron itself", () => {
    let now = toInstant({ milliseconds: Date.UTC(2024, 0, 1, 10, 30, 0) });
    // The runtime owns the one policy for a throwing timers callback (rethrow in a Node-like
    // environment, log in a browser-like one - see Itimers). Catching here would hide cron's
    // failures from it, so the exception has to leave this callback untouched.
    const host = fakeHost(
      () => "Etc/UTC",
      () => now,
    );
    const sut = new CronApi(host as unknown as IAddonHost<unknown>);
    const error = new Error("boom");
    sut.schedule("* * * * *", () => {
      throw error;
    });

    now = toInstant({ milliseconds: Date.UTC(2024, 0, 1, 10, 31, 0) });
    expect(() => host.recurring[0]?.callback()).toThrow(error);
  });

  test("disposing the scheduled handle disposes the timer handle underneath it", () => {
    const host = fakeHost(
      () => "Etc/UTC",
      () => asEpochMilliseconds(),
    );
    const sut = new CronApi(host as unknown as IAddonHost<unknown>);
    const handle = sut.schedule("* * * * *", () => {});
    handle.dispose();
    expect(host.cleared).toEqual([handle]);
  });

  test("schedule() also accepts a JSON ICronSpec instead of a cron expression string", () => {
    const now = toInstant({ milliseconds: Date.UTC(2024, 0, 1, 8, 0, 0) });
    const host = fakeHost(
      () => "Etc/UTC",
      () => now,
    );
    const sut = new CronApi(host as unknown as IAddonHost<unknown>);
    sut.schedule({ minute: 30, hour: 9 }, () => {});
    expect(host.recurring[0]?.initialDelay?.milliseconds).toBe(
      Date.UTC(2024, 0, 1, 9, 30, 0) - now,
    );
  });

  test("schedule() with a spec throws the same way an invalid spec field would", () => {
    const host = fakeHost(
      () => "Etc/UTC",
      () => asEpochMilliseconds(),
    );
    const sut = new CronApi(host as unknown as IAddonHost<unknown>);
    expect(() => sut.schedule({ minute: 60 }, () => {})).toThrow(/out of range/);
    expect(host.recurring).toHaveLength(0);
  });

  test("resolves delays against the runtime's timezone", () => {
    const now = toInstant({ milliseconds: Date.UTC(2024, 2, 25, 10, 0, 0) });
    const host = fakeHost(
      () => "Europe/Paris",
      () => now,
    );
    const sut = new CronApi(host as unknown as IAddonHost<unknown>);
    sut.schedule("0 9 * * *", () => {});
    const parsed = parseCronExpression("0 9 * * *", defaultCalendarScheme);
    expect(host.recurring[0]?.initialDelay?.milliseconds).toBe(
      computeNextOccurrence(parsed, now, "Europe/Paris", defaultCalendarScheme) - now,
    );
  });

  describe("issue: a schedule must use the timezone the clock has when it is created", () => {
    test("a schedule created after the timezone changed uses the new one", () => {
      let timezone = "Etc/UTC";
      const now = toInstant({ milliseconds: Date.UTC(2024, 0, 1, 0, 0, 0) });
      const host = fakeHost(
        () => timezone,
        () => now,
      );
      const sut = new CronApi(host as unknown as IAddonHost<unknown>);

      timezone = "Asia/Tokyo";
      sut.schedule("0 9 * * *", () => {});

      const parsed = parseCronExpression("0 9 * * *", defaultCalendarScheme);
      expect(host.recurring[0]?.initialDelay?.milliseconds).toBe(
        computeNextOccurrence(parsed, now, "Asia/Tokyo", defaultCalendarScheme) - now,
      );
      // 09:00 in Tokyo is 00:00Z, so the delay must not be the 9h a UTC reading would give.
      expect(host.recurring[0]?.initialDelay?.milliseconds).not.toBe(
        computeNextOccurrence(parsed, now, "Etc/UTC", defaultCalendarScheme) - now,
      );
    });

    test("an already-created schedule keeps its own timezone when the clock's changes later", () => {
      let timezone = "Etc/UTC";
      let now = toInstant({ milliseconds: Date.UTC(2024, 0, 1, 0, 0, 0) });
      const host = fakeHost(
        () => timezone,
        () => now,
      );
      const sut = new CronApi(host as unknown as IAddonHost<unknown>);
      sut.schedule("0 9 * * *", () => {});

      timezone = "Asia/Tokyo";
      const parsed = parseCronExpression("0 9 * * *", defaultCalendarScheme);
      const utcOccurrence = computeNextOccurrence(parsed, now, "Etc/UTC", defaultCalendarScheme);
      now = toInstant({ milliseconds: utcOccurrence });
      // Re-arming still walks the UTC occurrence chain this schedule started on.
      expect((host.recurring[0]?.callback() as IDurationSpec)?.milliseconds).toBe(
        computeNextOccurrence(parsed, utcOccurrence, "Etc/UTC", defaultCalendarScheme) -
          utcOccurrence,
      );
    });
  });
});
