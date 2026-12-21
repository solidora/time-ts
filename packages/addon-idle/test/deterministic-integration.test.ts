import { describe, expect, test } from "vite-plus/test";
import { createTimeProvider } from "@solidora/time/deterministic";
import { defineUtcOnlyAdapter, toInstant } from "@solidora/time";
import { addon } from "../src/deterministic.ts";
import type { IIdleDeadline } from "../src/types.ts";

/*
 * A real manual runtime, built through the public builder, not the
 * recorded-calls fake used in deterministic-idle-api.test.ts,
 * since a request `timeout` runs on the runtime's own timers.
 */
const DAY = 24 * 60 * 60 * 1000;
const numberAdapter = defineUtcOnlyAdapter<number>({
  utcNow: () => Date.now(),
  timestampNow: () => toInstant({ milliseconds: Date.now() }),
  utcFromTimestamp: (timestamp) => timestamp,
  toTimestamp: (time) => toInstant({ milliseconds: Number(time) }),
  addYears: (time, years) => time + years * 365 * DAY,
  addMonths: (time, months) => time + months * 30 * DAY,
});

/** Builds a manual provider at time 0 with the addon. */
function createIdleRuntime() {
  return createTimeProvider(numberAdapter)
    .use(addon())
    .asManual((manual) => manual.withInitialTime(0))
    .create();
}

describe("idleAddon (deterministic, real due-heap engine)", () => {
  test("a request without a timeout doesn't run by itself, even days later", () => {
    const runtime = createIdleRuntime();
    let called = false;
    runtime.scheduler.idle.request(() => (called = true));
    runtime.clock.moveBy({ days: 365 });
    expect(called).toBe(false);
  });

  test("a drained request receives a deadline that did not time out", () => {
    const runtime = createIdleRuntime();
    const deadlines: IIdleDeadline[] = [];
    runtime.scheduler.idle.request((deadline) => deadlines.push(deadline));
    runtime.scheduler.idle.drain();
    expect(deadlines.map((d) => [d.didTimeout, d.timeRemaining()])).toEqual([[false, 50]]);
  });

  test("a request still pending at its timeout runs once, with didTimeout set", () => {
    const runtime = createIdleRuntime();
    const deadlines: IIdleDeadline[] = [];
    runtime.scheduler.idle.request((deadline) => deadlines.push(deadline), { timeout: 100 });
    runtime.clock.moveBy({ milliseconds: 99 });
    expect(deadlines).toEqual([]);
    runtime.clock.moveBy({ milliseconds: 1 });
    expect(deadlines.map((d) => [d.didTimeout, d.timeRemaining()])).toEqual([[true, 0]]);
    expect(runtime.scheduler.idle.drain()).toBe(0);
  });

  test("a request drained before its timeout does not run again when it elapses", () => {
    const runtime = createIdleRuntime();
    let runs = 0;
    runtime.scheduler.idle.request(() => runs++, { timeout: 100 });
    runtime.scheduler.idle.drain();
    runtime.clock.moveBy({ milliseconds: 100 });
    expect([runs, runtime.scheduler.timers.pendingCount]).toEqual([1, 0]);
  });

  test("disposing a request also cancels its timeout", () => {
    const runtime = createIdleRuntime();
    let runs = 0;
    runtime.scheduler.idle.request(() => runs++, { timeout: 100 }).dispose();
    runtime.clock.moveBy({ milliseconds: 100 });
    expect([runs, runtime.scheduler.timers.pendingCount]).toEqual([0, 0]);
  });

  test.each([0, -1])("a timeout of %i never fires on its own", (timeout) => {
    const runtime = createIdleRuntime();
    let runs = 0;
    runtime.scheduler.idle.request(() => runs++, { timeout });
    runtime.clock.moveBy({ days: 1 });
    expect([runs, runtime.scheduler.idle.pendingCount]).toEqual([0, 1]);
  });

  test("on a fixed clock, a request only runs when drained, and one with a timeout throws", () => {
    const { idle } = createTimeProvider(numberAdapter)
      .use(addon())
      .asArranged((arrange) => arrange.withFixedTime(0))
      .create().scheduler;
    let runs = 0;
    idle.request(() => runs++);
    expect(() => idle.request(() => runs++, { timeout: 100 })).toThrow(
      "A fixed clock never fires timers",
    );
    expect([idle.pendingCount, idle.drain(), runs]).toEqual([1, 1, 1]);
  });
});
