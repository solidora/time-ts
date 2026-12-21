import { describe, expect, test } from "vite-plus/test";
import { createTimeProvider } from "@solidora/time/deterministic";
import { defineUtcOnlyAdapter, toInstant } from "@solidora/time";
import { addon } from "../src/deterministic.ts";

/*
 * A real manual runtime, built through the public builder, not the
 * recorded-calls fake used in deterministic-animation-frame-api.test.ts.
 * The addon's own unit tests only check delegation, so a genuinely self-rescheduling
 * requestAnimationFrame loop advanced across real time needs the real due-heap/moveBy()
 * engine underneath it to be exercised at all.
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
function createManualRuntime(used: ReturnType<typeof addon> = addon()) {
  return createTimeProvider(numberAdapter)
    .use(used)
    .asManual((manual) => manual.withInitialTime(0))
    .create();
}

const createAnimatedRuntime = () => createManualRuntime();

describe("animationFrameAddon (deterministic, real due-heap engine)", () => {
  test("frames are counted apart from timers, skipped by moveUntil, and still fire on a move", () => {
    const runtime = createAnimatedRuntime();
    let frames = 0;
    runtime.scheduler.animation.scheduleFrame(() => frames++);
    expect(runtime.scheduler.animation.pendingCount).toBe(1);
    expect([runtime.scheduler.timers.pendingCount, runtime.scheduler.timers.nextDueTime]).toEqual([
      0,
      undefined,
    ]);
    runtime.clock.moveUntil("noTimers");
    expect(frames).toBe(0);
    runtime.clock.moveBy({ milliseconds: 17 });
    expect([frames, runtime.scheduler.animation.pendingCount]).toEqual([1, 0]);
  });

  test("each frame callback receives the monotonic time it runs at", () => {
    const runtime = createAnimatedRuntime();
    const times: number[] = [];
    const loop = (time: number) => {
      times.push(time);
      runtime.scheduler.animation.scheduleFrame(loop);
    };
    runtime.scheduler.animation.scheduleFrame(loop);
    runtime.clock.moveBy({ milliseconds: 50 });
    expect(times).toEqual([1000 / 60, 2000 / 60, 3000 / 60]);
  });

  test("a self-rescheduling requestAnimationFrame loop fires once per frame across a single large moveBy(), not once total", () => {
    const timeProvider = createAnimatedRuntime();
    let frameCount = 0;
    function loop() {
      frameCount++;
      timeProvider.scheduler.animation.scheduleFrame(loop);
    }
    timeProvider.scheduler.animation.scheduleFrame(loop);

    timeProvider.clock.moveBy({ milliseconds: 1000 }); // ~60 frames at the default 60fps

    expect(frameCount).toBe(60);
  });

  test("gives the same total frame count whether advanced in one jump or several smaller ones", () => {
    const timeProvider = createAnimatedRuntime();
    let frameCount = 0;
    function loop() {
      frameCount++;
      timeProvider.scheduler.animation.scheduleFrame(loop);
    }
    timeProvider.scheduler.animation.scheduleFrame(loop);

    for (let i = 0; i < 5; i++) {
      timeProvider.clock.moveBy({ milliseconds: 200 });
    }

    expect(frameCount).toBe(60);
  });

  test("respects a configured hostFramesRate for the frame count, not just the scheduled delay", () => {
    const timeProvider = createManualRuntime(addon({ hostFramesRate: 90 }));
    let frameCount = 0;
    function loop() {
      frameCount++;
      timeProvider.scheduler.animation.scheduleFrame(loop);
    }
    timeProvider.scheduler.animation.scheduleFrame(loop);

    timeProvider.clock.moveBy({ milliseconds: 1000 }); // ~90 frames at 90fps

    expect(frameCount).toBe(90);
  });
});
