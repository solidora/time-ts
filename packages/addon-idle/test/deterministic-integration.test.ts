import { describe, expect, test } from "vite-plus/test";
import { createTimeProvider, type IManualRuntime } from "@solidora/time/deterministic";
import { defineUtcOnlyAdapter, toInstant } from "@solidora/time";
import { addon as addonBuilderFactory } from "../src/deterministic.ts";
import type { IIdleDeadline, WithDeterministicIdleApi } from "../src/types.ts";

/*
 * A real manual runtime, built through the public builder, not the
 * recorded-calls fake used in deterministic.test.ts / deterministic-idle-scheduler.test.ts,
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

/** Builds a manual provider at time 0 with the addon, and hands back the runtime behind it. */
function createManualRuntime(): IManualRuntime<number> {
  let runtime: IManualRuntime<number> | undefined;
  const capture = () => ({
    create: () => ({
      applyToRuntime: (captured: IManualRuntime<number>) => (runtime = captured),
      dispose: () => {},
      isDisposed: false,
    }),
  });
  createTimeProvider
    .for(numberAdapter)
    .use(addonBuilderFactory)
    .use(capture as never)
    .asManual()
    .withInitialTime(0)
    .create();
  return runtime!;
}

function createIdleRuntime(): IManualRuntime<number> & WithDeterministicIdleApi {
  const runtime = createManualRuntime();
  return runtime as IManualRuntime<number> & WithDeterministicIdleApi;
}

describe("idleAddon (deterministic, real due-heap engine)", () => {
  test("a request without a timeout doesn't run by itself, even days later", () => {
    const runtime = createIdleRuntime();
    let called = false;
    runtime.scheduler.idle.request(() => (called = true));
    runtime.moveBy({ days: 365 });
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
    runtime.moveBy({ milliseconds: 99 });
    expect(deadlines).toEqual([]);
    runtime.moveBy({ milliseconds: 1 });
    expect(deadlines.map((d) => [d.didTimeout, d.timeRemaining()])).toEqual([[true, 0]]);
    expect(runtime.scheduler.idle.drain()).toBe(0);
  });

  test("a request drained before its timeout does not run again when it elapses", () => {
    const runtime = createIdleRuntime();
    let runs = 0;
    runtime.scheduler.idle.request(() => runs++, { timeout: 100 });
    runtime.scheduler.idle.drain();
    runtime.moveBy({ milliseconds: 100 });
    expect([runs, runtime.scheduler.timers.pendingCount]).toEqual([1, 0]);
  });

  test("disposing a request also cancels its timeout", () => {
    const runtime = createIdleRuntime();
    let runs = 0;
    runtime.scheduler.idle.request(() => runs++, { timeout: 100 }).dispose();
    runtime.moveBy({ milliseconds: 100 });
    expect([runs, runtime.scheduler.timers.pendingCount]).toEqual([0, 0]);
  });

  test.each([0, -1])("a timeout of %i never fires on its own", (timeout) => {
    const runtime = createIdleRuntime();
    let runs = 0;
    runtime.scheduler.idle.request(() => runs++, { timeout });
    runtime.moveBy({ days: 1 });
    expect([runs, runtime.scheduler.idle.pendingCount]).toEqual([0, 1]);
  });
});
