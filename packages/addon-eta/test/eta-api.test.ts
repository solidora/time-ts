import { describe, expect, test } from "vite-plus/test";
import {
  asEpochMilliseconds,
  toDuration,
  toInstant,
  type EpochMilliseconds,
  type IDurationSpec,
  type IAddonHost,
  type IScheduledHandle,
  type ITimers,
} from "@solidora/time";
import { createEtaApi } from "../src/eta-api.ts";
import { EtaTrackBuilder } from "../src/eta-tracker.ts";
import type { IEtaDurationSnapshot } from "../src/types.ts";

function fakeHost(timestampNowDelegate: () => EpochMilliseconds): IAddonHost<unknown> & {
  timers: ITimers;
  clock: {
    get timestampNow(): EpochMilliseconds;
  };
  intervals: { callback: () => void; delay: number | undefined }[];
} {
  const intervals: { callback: () => void; delay: number | undefined }[] = [];
  return {
    intervals,
    timestampNow: timestampNowDelegate,
    clock: {
      timestampNow: timestampNowDelegate,
      monotonicNow: timestampNowDelegate,
    },
    timers: {
      once() {
        throw new Error("not used by the eta addon");
      },
      every(durationSpec: IDurationSpec, callback: () => void) {
        intervals.push({ callback, delay: toDuration(durationSpec) });
        return {} as IScheduledHandle;
      },
      recurring() {
        throw new Error("not used by the eta addon");
      },
      wait() {
        throw new Error("not used by the eta addon");
      },
    },
  } as unknown as IAddonHost<unknown> & {
    timers: ITimers;
    clock: {
      get timestampNow(): EpochMilliseconds;
    };
    intervals: { callback: () => void; delay: number | undefined }[];
  };
}

describe("createEtaApi", () => {
  test("estimate() returns an EtaTrackBuilder", () => {
    const host = fakeHost(() => asEpochMilliseconds());
    const sut = createEtaApi(host);
    expect(sut.estimate()).toBeInstanceOf(EtaTrackBuilder);
  });

  test("wires the builder to its own scheduler", () => {
    const host = fakeHost(() => asEpochMilliseconds());
    const sut = createEtaApi(host);
    sut
      .estimate()
      .withEstimatedDuration(1000)
      .start(() => {});
    expect(host.intervals).toHaveLength(1);
  });

  test("wires the builder to its own (live) timestampNow, read fresh on every estimate()", () => {
    const host = fakeHost(() => toInstant({ milliseconds: now }));
    let now = 42;
    const sut = createEtaApi(host);
    const first: IEtaDurationSnapshot[] = [];
    sut
      .estimate()
      .withEstimatedDuration(0)
      .start((s: IEtaDurationSnapshot) => first.push(s));

    now = 100;
    const second: IEtaDurationSnapshot[] = [];
    sut
      .estimate()
      .withEstimatedDuration(0)
      .start((s: IEtaDurationSnapshot) => second.push(s));

    host.intervals[0]!.callback();
    host.intervals[1]!.callback();
    expect(first[0]!.startTime).toBe(42);
    expect(second[0]!.startTime).toBe(100);
  });
});
