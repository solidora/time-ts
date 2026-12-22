/*
  The test providers (`@solidora/time/deterministic`): what a test suite runs, once or more per
  test. Each scenario is a whole test body: create, schedule, move, dispose.
*/
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter as luxon } from "@solidora/time-adapter-luxon";
import { adapter as native } from "@solidora/time-adapter-native";
import { ISO_INPUTS, START, TIMEZONE, defineScenarios, keep } from "./fixtures.ts";

const TIMERS = 1000;

function manual() {
  return createTimeProvider(native)
    .asManual((options) => options.withInitialTime(START))
    .create();
}

/**
 * Spreads delays over 10 s in a scrambled order, so the heap does real sift work. Never 0: a
 * timer due now fires as soon as it is scheduled.
 */
function delayOf(i: number): number {
  return 1 + ((i * 7919) % 10_000);
}

function createAndDisposeManual(): number {
  using provider = manual();
  return provider.clock.timestampNow();
}

function createAndDisposeFixed(): number {
  using provider = createTimeProvider(native)
    .asArranged((arrange) => arrange.withFixedTime(START))
    .create();
  return provider.clock.timestampNow();
}

function readSequence(): number {
  using provider = createTimeProvider(native)
    .asArranged((arrange) => arrange.withTimeSequence(ISO_INPUTS))
    .create();
  let reads = 0;
  for (let i = 0; i < ISO_INPUTS.length; i++) {
    keep(provider.clock.utcNow());
    reads++;
  }
  return reads;
}

function timeoutsToLastTimer(): number {
  using provider = manual();
  let fired = 0;
  for (let i = 0; i < TIMERS; i++)
    provider.scheduler.timers.once({ milliseconds: delayOf(i) }, () => fired++);
  provider.clock.moveTo("lastTimer");
  return fired;
}

function timeoutsCancelled(): number {
  using provider = manual();
  let fired = 0;
  const handles = [];
  for (let i = 0; i < TIMERS; i++)
    handles.push(provider.scheduler.timers.once({ milliseconds: delayOf(i) }, () => fired++));
  for (const handle of handles) handle.dispose();
  provider.clock.moveBy({ seconds: 10 });
  return fired + provider.scheduler.timers.pendingCount;
}

function intervalInOneMove(): number {
  using provider = manual();
  let fired = 0;
  provider.scheduler.timers.every({ milliseconds: 10 }, () => fired++);
  provider.clock.moveBy({ seconds: 10 });
  return fired;
}

/** The README's retry loop: each failed attempt backs off a little longer. */
function recurringBackoff(): number {
  using provider = manual();
  let attempts = 0;
  provider.scheduler.timers.recurring(() =>
    ++attempts === 200 ? false : { milliseconds: attempts * 10 },
  );
  provider.clock.moveUntil("noTimers");
  return attempts;
}

function microtasks(): number {
  using provider = manual();
  let ran = 0;
  for (let i = 0; i < TIMERS; i++) provider.scheduler.microtasks.queue(() => ran++);
  provider.scheduler.microtasks.drain();
  return ran;
}

function marksAndMeasures(): number {
  using provider = manual();
  for (let i = 0; i < 100; i++) {
    provider.timings.mark(`start-${i}`);
    provider.clock.moveBy({ milliseconds: 5 });
    provider.timings.mark(`end-${i}`);
    provider.timings.measure(`step-${i}`, { start: `start-${i}`, end: `end-${i}` });
  }
  return provider.timings.entries().length;
}

/** Months are calendar moves: each one goes through the adapter's date library. */
function monthlyMoves(): number {
  using provider = createTimeProvider(luxon)
    .asManual((options) => options.withInitialTime(START))
    .withTimezone(TIMEZONE)
    .create();
  for (let i = 0; i < 120; i++) provider.clock.moveBy({ months: 1 });
  return provider.clock.utcNow().year;
}

defineScenarios({
  providers: [
    ["manual provider: create and dispose", createAndDisposeManual, Date.parse(START)],
    ["fixed provider: create and dispose", createAndDisposeFixed, Date.parse(START)],
    ["sequence provider: declare and read 100 instants", readSequence, ISO_INPUTS.length],
  ],
  timers: [
    ["1000 timeouts: moveTo lastTimer", timeoutsToLastTimer, TIMERS],
    ["1000 timeouts: cancelled before they fire", timeoutsCancelled, 0],
    ["interval: 1000 runs in one moveBy", intervalInOneMove, TIMERS],
    ["recurring backoff: 200 attempts with moveUntil", recurringBackoff, 200],
  ],
  microtasks: [["1000 microtasks: queue and drain", microtasks, TIMERS]],
  timings: [["timings: 100 mark pairs and measures", marksAndMeasures, 300]],
  calendar: [["luxon manual provider: 120 monthly moves", monthlyMoves, 2036]],
});
