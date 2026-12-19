import { describe, expect, test } from "vite-plus/test";
import { toDuration, type IDurationSpec, type IScheduledHandle } from "@solidora/time";
import type { IDeterministicAddonHost } from "@solidora/time/deterministic";
import { DeterministicAnimationFrameApi } from "../src/deterministic-animation-frame-api.ts";

interface IScheduled {
  readonly callback: () => void;
  readonly delayMs: number;
  disposed: boolean;
}

/* Frames go on an addon queue, which core's own tests cover: these only check the delegation. */
function fakeHost(): IDeterministicAddonHost<unknown> & { scheduled: IScheduled[] } {
  const scheduled: IScheduled[] = [];
  return {
    scheduled,
    clock: { monotonicNow: () => 42 },
    createQueue: () => ({
      schedule(delay: IDurationSpec, callback: () => void): IScheduledHandle {
        const entry: IScheduled = { callback, delayMs: toDuration(delay), disposed: false };
        scheduled.push(entry);
        return { dispose: () => (entry.disposed = true) } as unknown as IScheduledHandle;
      },
      get pendingCount() {
        return scheduled.filter((entry) => !entry.disposed).length;
      },
      takeOut: () => [],
    }),
  } as unknown as IDeterministicAddonHost<unknown> & { scheduled: IScheduled[] };
}

describe("DeterministicAnimationFrameApi", () => {
  test("scheduleFrame queues the callback one frame later, called with the monotonic time", () => {
    const host = fakeHost();
    const times: number[] = [];
    new DeterministicAnimationFrameApi(host, 60).scheduleFrame((time) => times.push(time));
    expect(host.scheduled).toHaveLength(1);
    host.scheduled[0]!.callback();
    expect(times).toEqual([42]);
    expect(host.scheduled[0]!.delayMs).toBeCloseTo(1000 / 60, 5);
  });

  test("the frame rate sets the delay", () => {
    const host = fakeHost();
    new DeterministicAnimationFrameApi(host, 100).scheduleFrame(() => {});
    expect(host.scheduled[0]!.delayMs).toBe(10);
  });

  test("scheduleFrame works unbound, like the native function", () => {
    const host = fakeHost();
    const { scheduleFrame } = new DeterministicAnimationFrameApi(host, 60);
    scheduleFrame(() => {});
    expect(host.scheduled).toHaveLength(1);
  });

  test("pendingCount counts the queued frames", () => {
    const sut = new DeterministicAnimationFrameApi(fakeHost(), 60);
    sut.scheduleFrame(() => {});
    const handle = sut.scheduleFrame(() => {});
    expect(sut.pendingCount).toBe(2);
    handle.dispose();
    expect(sut.pendingCount).toBe(1);
  });
});
