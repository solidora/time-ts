/**
 * The addons, on manual providers over the native adapter: cron parsing and next-occurrence
 * search, ETA estimation, and the animation-frame and idle queues reached through compat.
 */
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native";
import { adapter as temporal } from "@solidora/time-adapter-temporal";
import { addon as animationFrame } from "@solidora/time-addon-animation-frame/deterministic";
import { addon as compat } from "@solidora/time-addon-compat/deterministic";
import { addon as cron, type ICronSpec } from "@solidora/time-addon-cron/deterministic";
import { addon as eta } from "@solidora/time-addon-eta/deterministic";
import { addon as idle } from "@solidora/time-addon-idle/deterministic";
import { benchmark } from "./harness.ts";

const EXPRESSIONS = [
  "* * * * *",
  "*/5 * * * *",
  "0 9 * * MON-FRI",
  "30 2 1 * *",
  "0 0 1 JAN *",
  "15,45 8-18/2 * * 1-5",
  "0 12 13 * FRI",
  "0 0 29 FEB *",
  "5 4 * * sun",
  "0 22 * * 7",
  "0-30/10 6,18 * MAR-OCT *",
  "59 23 31 DEC *",
] as const;

const SPECS: ICronSpec[] = [
  { minute: { from: 0, to: 45, step: 15 } },
  { hour: 9, dayOfWeek: ["MON", "WED", "FRI"] },
  { minute: 0, hour: [0, 12], dayOfMonth: { from: 1, to: 7 }, month: ["JAN", "JUL"] },
  { minute: "30", hour: "3", dayOfWeek: "SAT" },
];

// Parsing, plus the first next-occurrence search that schedule() runs, for expressions that each
// take a different path: steps, ranges, lists, names, the day-of-month/day-of-week rule, leap days.
benchmark("cron: schedule and cancel 12 expressions and 4 JSON specs, 5 times", {
  setup: () =>
    createTimeProvider(adapter)
      .use(cron())
      .asManual((options) => options.withInitialTime("2026-01-05T08:00:00.000Z"))
      .create(),
  run: ({ scheduler }) => {
    let scheduled = 0;
    for (let round = 0; round < 5; round++) {
      for (const expression of EXPRESSIONS) {
        scheduler.cron.schedule(expression, () => {}).dispose();
        scheduled++;
      }
      for (const spec of SPECS) {
        scheduler.cron.schedule(spec, () => {}).dispose();
        scheduled++;
      }
    }
    return scheduled;
  },
  check: (scheduled) => scheduled === 80,
  teardown: (provider) => provider.dispose(),
});

// A business-hours job in a DST timezone, through the week Europe/Paris moves to summer time
// (2026-03-29): each run searches the next occurrence in local wall-clock time. On the Temporal
// adapter, which has timezones and no calendar scheme of its own: the search is core's.
benchmark("cron: every 15 min in business hours, one week across a DST change", {
  setup: () =>
    createTimeProvider(temporal)
      .use(cron())
      .asManual((options) => options.withInitialTime("2026-03-26T00:00:00.000Z"))
      .withTimezone("Europe/Paris")
      .create(),
  run: ({ clock, scheduler }) => {
    let runs = 0;
    scheduler.cron.schedule("*/15 9-17 * * MON-FRI", () => runs++);
    clock.moveBy({ days: 7 });
    return runs;
  },
  // Thu 26, Fri 27, Mon 30, Tue 31, Wed 1 (Thu 2 starts at 09:00 Paris, past the 7 days): 5 * 36
  check: (runs) => runs === 180,
  teardown: (provider) => provider.dispose(),
});

// A long task reporting progress: the estimator updates on every call, and the notifications run
// on the provider's timers.
benchmark("eta: 2000 progress updates, smoothed rate, notified every 500ms", {
  setup: () => createTimeProvider(adapter).use(eta()).asManual().create(),
  run: ({ clock, eta: estimator }) => {
    let notifications = 0;
    const tracker = estimator
      .estimate()
      .withKnownTotal(2000)
      .withAlgorithm("smoothed")
      .withNotificationInterval(500)
      .start(() => notifications++);
    for (let item = 0; item < 2000; item++) {
      clock.moveBy({ milliseconds: 5 + (item % 10) });
      tracker.progress(1);
    }
    tracker.done();
    return notifications;
  },
  check: (notifications) => notifications > 0,
  teardown: (provider) => provider.dispose(),
});

// A render loop: every frame requests the next one through compat, as code written against the
// browser's requestAnimationFrame does.
benchmark("animation frames: 600-frame render loop through compat", {
  setup: () =>
    createTimeProvider(adapter)
      .use(animationFrame({ hostFramesRate: 60 }))
      .use(compat())
      .asManual()
      .create(),
  run: ({ clock, compat: host }) => {
    let frames = 0;
    const frame = () => {
      if (++frames < 600) host.requestAnimationFrame(frame);
    };
    host.requestAnimationFrame(frame);
    clock.moveBy({ seconds: 10 });
    return frames;
  },
  check: (frames) => frames === 600,
  teardown: (provider) => provider.dispose(),
});

// Background work through compat.requestIdleCallback: half the requests carry a timeout that
// fires first, the rest are drained in batches between frames.
benchmark("idle callbacks: 300 requests, half timing out, drained in batches", {
  setup: () => createTimeProvider(adapter).use(idle()).use(compat()).asManual().create(),
  run: ({ clock, compat: host, scheduler }) => {
    let ran = 0;
    let timedOut = 0;
    for (let index = 0; index < 300; index++) {
      host.requestIdleCallback(
        (deadline) => (deadline.didTimeout ? timedOut++ : ran++),
        index % 2 === 0 ? { timeout: 10 } : undefined,
      );
    }
    clock.moveBy({ milliseconds: 16 });
    while (scheduler.idle.pendingCount > 0) {
      scheduler.idle.drain(25);
      clock.moveBy({ milliseconds: 16 });
    }
    return ran * 1000 + timedOut;
  },
  check: (result) => result === 150_150,
  teardown: (provider) => provider.dispose(),
});
