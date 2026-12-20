import { describe, expect, test } from "vite-plus/test";
import { defineUtcOnlyAdapter, toInstant } from "@solidora/time";
import { createTimeProvider } from "@solidora/time/deterministic";
import { addon, type WithIdleApi } from "../src/deterministic.ts";

const numberAdapter = defineUtcOnlyAdapter<number>({
  utcNow: () => 0,
  timestampNow: () => toInstant({ milliseconds: 0 }),
  utcFromTimestamp: (timestamp) => timestamp,
  toTimestamp: (time) => toInstant({ milliseconds: Number(time) }),
  addYears: (time) => time,
  addMonths: (time) => time,
});

const create = () => createTimeProvider(numberAdapter).use(addon()).asManual().create();

describe("idle addon (deterministic)", () => {
  test("is named idle", () => {
    expect(addon().name).toBe("idle");
  });

  test("adds scheduler.idle with request, drain and pendingCount", () => {
    const { idle } = create().scheduler;
    expect(idle).toMatchObject({
      request: expect.any(Function),
      drain: expect.any(Function),
      pendingCount: 0,
    });
    // A getter in an object literal would push every runtime into the old generation.
    expect(Object.keys(idle)).toEqual(["request", "drain"]);
  });

  test("request and drain work unbound, like the native functions", () => {
    // oxlint-disable-next-line typescript/unbound-method -- bound: what this test checks
    const { request, drain } = create().scheduler.idle;
    let called = false;
    request(() => (called = true));
    expect([drain(), called]).toEqual([1, true]);
  });

  test("pendingCount counts requests until they are drained", () => {
    const { idle } = create().scheduler;
    idle.request(() => {});
    idle.request(() => {});
    expect(idle.pendingCount).toBe(2);
    idle.drain(1);
    expect(idle.pendingCount).toBe(1);
  });

  test("each provider has its own pending requests", () => {
    const first = create().scheduler.idle;
    const second = create().scheduler.idle;
    first.request(() => {});
    expect([first.pendingCount, second.pendingCount]).toEqual([1, 0]);
  });

  test("the entry point's WithIdleApi types the deterministic facade", () => {
    const provider: WithIdleApi = create();
    provider.scheduler.idle.request(() => {});
    expect(provider.scheduler.idle.drain()).toBe(1);
  });
});
