/*
  The eta, idle and animation-frame addons, each composed onto a manual provider the way a test
  does, and driven through a realistic amount of simulated time.
*/
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter as native } from "@solidora/time-adapter-native";
import { addon as animationFrame } from "@solidora/time-addon-animation-frame/deterministic";
import { addon as compat } from "@solidora/time-addon-compat/deterministic";
import { addon as eta } from "@solidora/time-addon-eta/deterministic";
import { addon as idle } from "@solidora/time-addon-idle/deterministic";
import { START, defineScenarios } from "./harness.ts";

function etaProgress(algorithm: "windowed" | "smoothed"): number {
  using provider = createTimeProvider(native)
    .use(eta())
    .asManual((options) => options.withInitialTime(START))
    .create();
  let notifications = 0;
  const tracker = provider.eta
    .estimate()
    .withKnownTotal(1000)
    .withAlgorithm(algorithm)
    .withNotificationInterval(100)
    .start(() => notifications++);
  for (let i = 0; i < 1000; i++) {
    provider.clock.moveBy({ milliseconds: 10 });
    tracker.progress(1);
  }
  tracker.done();
  return notifications;
}

function idleDrain(): number {
  using provider = createTimeProvider(native)
    .use(idle())
    .asManual((options) => options.withInitialTime(START))
    .create();
  let ran = 0;
  for (let i = 0; i < 1000; i++) provider.scheduler.idle.request(() => ran++);
  provider.scheduler.idle.drain();
  return ran;
}

/** Half the requests carry a timeout that fires first; the rest are drained between frames. */
function idleTimeouts(): number {
  using provider = createTimeProvider(native)
    .use(idle())
    .use(compat())
    .asManual((options) => options.withInitialTime(START))
    .create();
  let timedOut = 0;
  for (let i = 0; i < 300; i++) {
    provider.compat.requestIdleCallback(
      (deadline) => {
        if (deadline.didTimeout) timedOut++;
      },
      i % 2 === 0 ? { timeout: 10 } : undefined,
    );
  }
  provider.clock.moveBy({ milliseconds: 16 });
  while (provider.scheduler.idle.pendingCount > 0) {
    provider.scheduler.idle.drain(25);
    provider.clock.moveBy({ milliseconds: 16 });
  }
  return timedOut;
}

/** An animation loop: each frame schedules the next one, for 10 s at the default 60 fps. */
function animationLoop(): number {
  using provider = createTimeProvider(native)
    .use(animationFrame())
    .asManual((options) => options.withInitialTime(START))
    .create();
  let frames = 0;
  const frame = () => {
    frames++;
    provider.scheduler.animation.scheduleFrame(frame);
  };
  provider.scheduler.animation.scheduleFrame(frame);
  provider.clock.moveBy({ seconds: 10 });
  return frames;
}

defineScenarios({
  eta: [
    ["eta: 1000 progress steps", () => etaProgress("windowed"), 101],
    ["eta: 1000 progress steps, smoothed rate", () => etaProgress("smoothed"), 101],
  ],
  idle: [
    ["idle: 1000 requests drained", idleDrain, 1000],
    ["idle: 300 requests, half timing out", idleTimeouts, 150],
  ],
  "animation-frame": [["animation-frame: 10 s frame loop", animationLoop, 599]],
});
