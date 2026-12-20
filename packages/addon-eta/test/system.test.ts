import { describe, expect, test } from "vite-plus/test";
import { type IAddonHost, type IScheduledHandle, type ITimers, toDuration } from "@solidora/time";
import { addon } from "../src/index.ts";

/* The eta addon reads only the host's clock and timers. */
function fakeHost(now: number): {
  host: IAddonHost<unknown>;
  intervals: { callback: () => void; delay: number | undefined }[];
} {
  const intervals: { callback: () => void; delay: number | undefined }[] = [];
  const timers: ITimers = {
    once() {
      throw new Error("not used by the eta addon");
    },
    every(durationSpec, callback) {
      intervals.push({ callback, delay: toDuration(durationSpec) });
      return {} as IScheduledHandle;
    },
    recurring() {
      throw new Error("not used by the eta addon");
    },
    wait() {
      throw new Error("not used by the eta addon");
    },
  };
  const clock = { timestampNow: () => now, monotonicNow: () => now };
  return {
    host: { timers, clock } as unknown as IAddonHost<unknown>,
    intervals,
  };
}

describe("eta addon (system)", () => {
  test("is named eta", () => {
    expect(addon().name).toBe("eta");
  });

  test("attach adds eta with an estimate function", () => {
    const { host } = fakeHost(0);
    expect(addon().attach(host)).toStrictEqual({ eta: { estimate: expect.any(Function) } });
  });

  test("estimate runs on the host's timers and clock", () => {
    const { host, intervals } = fakeHost(1000);
    const snapshots: { startTime: number }[] = [];
    addon()
      .attach(host)
      .eta.estimate()
      .withEstimatedDuration(5000)
      .start((snapshot) => snapshots.push(snapshot));
    expect(intervals).toHaveLength(1);
    intervals[0]!.callback();
    expect(snapshots[0]!.startTime).toBe(1000);
  });

  test("attach gives each provider its own api", () => {
    const sut = addon();
    const { host } = fakeHost(0);
    expect(sut.attach(host).eta).not.toBe(sut.attach(host).eta);
  });
});
