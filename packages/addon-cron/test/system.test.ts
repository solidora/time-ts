import { describe, expect, test } from "vite-plus/test";
import {
  DefaultCalendarScheme,
  type IScheduledHandle,
  type ICalendarSchemeDates,
  type ITimers,
  type IAddonHost,
  toInstant,
  type IDurationSpec,
} from "@solidora/time";
import { addon } from "../src/index.ts";
import { computeNextOccurrence, parseCronExpression } from "../src/cron-parser.ts";

const identityDates: ICalendarSchemeDates<number> = {
  toTimestamp: (time) => toInstant({ milliseconds: time }),
  utcFromTimestamp: (timestamp) => timestamp,
};
const defaultCalendarScheme = new DefaultCalendarScheme(identityDates);

/* The cron addon reads only the host's clock, timers and calendar scheme. */
function fakeHost(
  now: number,
  timezone?: string,
): {
  host: IAddonHost<number>;
  recurring: { callback: () => IDurationSpec | false; initialDelay?: IDurationSpec }[];
} {
  const recurring: { callback: () => IDurationSpec | false; initialDelay?: IDurationSpec }[] = [];
  const timers: ITimers = {
    once() {
      throw new Error("not used by the cron addon");
    },
    every() {
      throw new Error("not used by the cron addon");
    },
    recurring(callback, initialDelay) {
      recurring.push({ callback, initialDelay });
      return {} as IScheduledHandle;
    },
    wait() {
      throw new Error("not used by the cron addon");
    },
  };
  const clock =
    timezone === undefined ? { timestampNow: () => now } : { timestampNow: () => now, timezone };
  return {
    host: { timers, clock, calendarScheme: defaultCalendarScheme } as unknown as IAddonHost<number>,
    recurring,
  };
}

describe("cron addon (system)", () => {
  test("is named cron", () => {
    expect(addon().name).toBe("cron");
  });

  test("attach adds scheduler.cron with a schedule function", () => {
    const { host } = fakeHost(0, "Etc/UTC");
    expect(addon().attach(host)).toStrictEqual({
      scheduler: { cron: expect.objectContaining({ schedule: expect.any(Function) }) },
    });
  });

  test("schedule works unbound, on the host's timers", () => {
    const { host, recurring } = fakeHost(Date.UTC(2024, 0, 1, 10, 30, 0), "Etc/UTC");
    // oxlint-disable-next-line typescript/unbound-method -- bound: what this test checks
    const { schedule } = addon().attach(host).scheduler.cron;
    schedule("* * * * *", () => {});
    expect(recurring).toHaveLength(1);
  });

  test("runs in the host clock's timezone", () => {
    const now = Date.UTC(2024, 2, 25, 10, 0, 0);
    const { host, recurring } = fakeHost(now, "Europe/Paris");
    addon()
      .attach(host)
      .scheduler.cron.schedule("0 9 * * *", () => {});
    const parsed = parseCronExpression("0 9 * * *", defaultCalendarScheme);
    expect(recurring[0]?.initialDelay?.milliseconds).toBe(
      computeNextOccurrence(parsed, now, "Europe/Paris", defaultCalendarScheme) - now,
    );
  });

  test("defaults to Etc/UTC when the host clock has no timezone (UTC-only provider)", () => {
    const now = Date.UTC(2024, 2, 25, 10, 0, 0);
    const { host, recurring } = fakeHost(now);
    addon()
      .attach(host)
      .scheduler.cron.schedule("0 9 * * *", () => {});
    const parsed = parseCronExpression("0 9 * * *", defaultCalendarScheme);
    expect(recurring[0]?.initialDelay?.milliseconds).toBe(
      computeNextOccurrence(parsed, now, "Etc/UTC", defaultCalendarScheme) - now,
    );
  });

  test("attach gives each provider its own api", () => {
    const sut = addon();
    const { host } = fakeHost(0, "Etc/UTC");
    expect(sut.attach(host).scheduler.cron).not.toBe(sut.attach(host).scheduler.cron);
  });
});
