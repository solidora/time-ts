/*
  The addons, each composed onto a manual provider the way a test does, and driven through a
  realistic amount of simulated time.
*/
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter as luxon } from "@solidora/time-adapter-luxon";
import { adapter as native } from "@solidora/time-adapter-native";
import { addon as animationFrame } from "@solidora/time-addon-animation-frame/deterministic";
import { addon as compat } from "@solidora/time-addon-compat/deterministic";
import { addon as cron } from "@solidora/time-addon-cron/deterministic";
import { addon as eta } from "@solidora/time-addon-eta/deterministic";
import { addon as idle } from "@solidora/time-addon-idle/deterministic";
import { START, TIMEZONE, defineScenarios } from "./fixtures.ts";

/** Every 15 minutes in office hours: 36 runs a day, 5 days a week. */
const OFFICE_HOURS = "*/15 9-17 * * MON-FRI";

function cronWeekUtc(): number {
  using provider = createTimeProvider(native)
    .use(cron())
    .asManual((options) => options.withInitialTime(START))
    .create();
  let runs = 0;
  provider.scheduler.cron.schedule(OFFICE_HOURS, () => runs++);
  provider.clock.moveBy({ days: 7 });
  return runs;
}

/** In a timezone, each next occurrence is computed on the local calendar. */
function cronWeekLocal(): number {
  using provider = createTimeProvider(luxon)
    .use(cron())
    .asManual((options) => options.withInitialTime(START))
    .withTimezone(TIMEZONE)
    .create();
  let runs = 0;
  provider.scheduler.cron.schedule(OFFICE_HOURS, () => runs++);
  provider.clock.moveBy({ days: 7 });
  return runs;
}

function compatTimeouts(): number {
  using provider = createTimeProvider(native)
    .use(compat())
    .asManual((options) => options.withInitialTime(START))
    .create();
  let fired = 0;
  for (let i = 0; i < 1000; i++) {
    const handle = provider.compat.setTimeout(() => fired++, 1 + ((i * 7919) % 10_000));
    if (i % 2 === 0) provider.compat.clearTimeout(handle);
  }
  provider.clock.moveBy({ seconds: 10 });
  return fired;
}

function etaProgress(): number {
  using provider = createTimeProvider(native)
    .use(eta())
    .asManual((options) => options.withInitialTime(START))
    .create();
  let notifications = 0;
  const tracker = provider.eta
    .estimate()
    .withKnownTotal(1000)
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
  cron: [
    ["cron: a week of office-hours runs, UTC", cronWeekUtc, 180],
    ["cron: a week of office-hours runs, luxon in a timezone", cronWeekLocal, 180],
  ],
  compat: [["compat: 1000 setTimeout, half cleared", compatTimeouts, 500]],
  eta: [["eta: 1000 progress steps", etaProgress, 101]],
  idle: [["idle: 1000 requests drained", idleDrain, 1000]],
  "animation-frame": [["animation-frame: 10 s frame loop", animationLoop, 599]],
});
