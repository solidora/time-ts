import { describe, expect, test } from "vite-plus/test";
import { createTimeProvider, type IManualRuntime } from "@solidora/time/deterministic";
import { defineUtcOnlyAdapter, toInstant } from "@solidora/time";
import { addon as addonBuilderFactory } from "../src/deterministic.ts";
import type { WithDeterministicAnimationFrameApi } from "../src/types.ts";

/*
 * A real manual runtime, built through the public builder, not the
 * recorded-calls fake used in deterministic.test.ts / deterministic-animation-frame.test.ts.
 * The addon's own unit tests only check delegation, so a genuinely self-rescheduling
 * requestAnimationFrame loop advanced across real time needs the real due-heap/advance()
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

/** Builds a manual provider at time 0 with the addon, and hands back the runtime behind it. */
function createManualRuntime(
  addon: typeof addonBuilderFactory = addonBuilderFactory,
): IManualRuntime<number> {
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
    .use(addon)
    .use(capture as never)
    .asManual()
    .withInitialTime(0)
    .create();
  return runtime!;
}

function createAnimatedRuntime(): IManualRuntime<number> &
  WithDeterministicAnimationFrameApi<unknown> {
  const runtime = createManualRuntime();
  return runtime as IManualRuntime<number> & WithDeterministicAnimationFrameApi<unknown>;
}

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
    runtime.moveUntil("noTimers");
    expect(frames).toBe(0);
    runtime.moveBy({ milliseconds: 17 });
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
    runtime.moveBy({ milliseconds: 50 });
    expect(times).toEqual([1000 / 60, 2000 / 60, 3000 / 60]);
  });

  test("a self-rescheduling requestAnimationFrame loop fires once per frame across a single large advance(), not once total", () => {
    const timeProvider = createAnimatedRuntime();
    let frameCount = 0;
    function loop() {
      frameCount++;
      timeProvider.scheduler.animation.scheduleFrame(loop);
    }
    timeProvider.scheduler.animation.scheduleFrame(loop);

    timeProvider.advance({ milliseconds: 1000 }); // ~60 frames at the default 60fps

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
      timeProvider.advance({ milliseconds: 200 });
    }

    expect(frameCount).toBe(60);
  });

  test("respects a configured hostFramesRate for the frame count, not just the scheduled delay", () => {
    const runtime = createManualRuntime(<TDate>() =>
      addonBuilderFactory<TDate>().withHostFramesRate(90),
    );
    const timeProvider = runtime as IManualRuntime<number> &
      WithDeterministicAnimationFrameApi<unknown>;
    let frameCount = 0;
    function loop() {
      frameCount++;
      timeProvider.scheduler.animation.scheduleFrame(loop);
    }
    timeProvider.scheduler.animation.scheduleFrame(loop);

    runtime.advance({ milliseconds: 1000 }); // ~90 frames at 90fps

    expect(frameCount).toBe(90);
  });
});
