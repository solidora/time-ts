import { describe, expect, test } from "vite-plus/test";
import { defineUtcOnlyAdapter, toInstant } from "@solidora/time";
import { createTimeProvider } from "@solidora/time/deterministic";
import { addon, type WithAnimationFrameApi } from "../src/deterministic.ts";

const numberAdapter = defineUtcOnlyAdapter<number>({
  utcNow: () => 0,
  timestampNow: () => toInstant({ milliseconds: 0 }),
  utcFromTimestamp: (timestamp) => timestamp,
  toTimestamp: (time) => toInstant({ milliseconds: Number(time) }),
  addYears: (time) => time,
  addMonths: (time) => time,
});

const create = (used: ReturnType<typeof addon> | typeof addon = addon) =>
  createTimeProvider(numberAdapter).use(used).asManual().create();

/** The whole milliseconds a frame scheduled at 0 takes to fire. */
function firstFrameTime(provider: ReturnType<typeof create>): number {
  let fired = false;
  provider.scheduler.animation.scheduleFrame(() => (fired = true));
  let elapsed = 0;
  while (!fired) {
    provider.clock.moveBy({ milliseconds: 1 });
    elapsed++;
  }
  return elapsed;
}

describe("animation-frame addon (deterministic)", () => {
  test("is named animation-frame", () => {
    expect(addon().name).toBe("animation-frame");
  });

  test("adds scheduler.animation with scheduleFrame and pendingCount", () => {
    const { animation } = create().scheduler;
    expect(animation).toMatchObject({ scheduleFrame: expect.any(Function), pendingCount: 0 });
    // A getter in an object literal would push every runtime into the old generation.
    expect(Object.keys(animation)).toEqual(["scheduleFrame"]);
  });

  test("frames fire at 60 Hz by default", () => {
    expect(firstFrameTime(create())).toBe(Math.ceil(1000 / 60));
  });

  test("hostFramesRate sets the frame rate", () => {
    expect(firstFrameTime(create(addon({ hostFramesRate: 100 })))).toBe(10);
  });

  test("each addon() call keeps its own frame rate", () => {
    const fast = addon({ hostFramesRate: 100 });
    addon({ hostFramesRate: 10 });
    expect(firstFrameTime(create(fast))).toBe(10);
  });

  test.each([0, -1, -100, NaN])("throws for a non-positive hostFramesRate (%d)", (value) => {
    expect(() => addon({ hostFramesRate: value })).toThrow(
      `Invalid host frame rate (value was "${String(value)}")`,
    );
  });

  test("the entry point's WithAnimationFrameApi types the deterministic facade", () => {
    const provider: WithAnimationFrameApi<number> = create();
    provider.scheduler.animation.scheduleFrame(() => {});
    expect(provider.scheduler.animation.pendingCount).toBe(1);
  });
});
