/*
  The manual provider (`@solidora/time/deterministic`): timers, clock moves, microtasks and
  timings. Each scenario is a whole test body: create, schedule, move, dispose.
*/
import type { IScheduledHandle } from "@solidora/time";
import { createTimeProvider, type IUtcOnlyManualTimeProvider } from "@solidora/time/deterministic";
import { adapter as native } from "@solidora/time-adapter-native";
import { timezoneAdapters, utcOnlyAdapters } from "./adapters.ts";
import { START, TIMEZONE, defineScenarios, delayOf } from "./harness.ts";

const TIMERS = 1000;

const builder = createTimeProvider(native).asManual((options) => options.withInitialTime(START));

function timeoutsToLastTimer(): number {
  using provider = builder.create();
  let fired = 0;
  for (let i = 0; i < TIMERS; i++)
    provider.scheduler.timers.once({ milliseconds: delayOf(i) }, () => fired++);
  provider.clock.moveTo("lastTimer");
  return fired;
}

function timeoutsCancelled(): number {
  using provider = builder.create();
  let fired = 0;
  const handles = [];
  for (let i = 0; i < TIMERS; i++)
    handles.push(provider.scheduler.timers.once({ milliseconds: delayOf(i) }, () => fired++));
  for (const handle of handles) handle.dispose();
  provider.clock.moveBy({ seconds: 10 });
  return fired + provider.scheduler.timers.pendingCount;
}

function intervalInOneMove(): number {
  using provider = builder.create();
  let fired = 0;
  provider.scheduler.timers.every({ milliseconds: 10 }, () => fired++);
  provider.clock.moveBy({ seconds: 10 });
  return fired;
}

/** The README's retry loop: each failed attempt backs off a little longer. */
function recurringBackoff(): number {
  using provider = builder.create();
  let attempts = 0;
  provider.scheduler.timers.recurring(() =>
    ++attempts === 200 ? false : { milliseconds: attempts * 10 },
  );
  provider.clock.moveUntil("noTimers");
  return attempts;
}

/** Every job backs off on its own schedule, and the clock steps from one due time to the next. */
function retryJobs(): number {
  using provider = builder.create();
  let attempts = 0;
  for (let job = 0; job < 100; job++) {
    let delay = 100 + job;
    let left = 6;
    provider.scheduler.timers.recurring(() => {
      attempts++;
      if (--left === 0) return false;
      delay *= 2;
      return { milliseconds: delay };
    });
  }
  while (provider.scheduler.timers.pendingCount > 0) provider.clock.moveTo("nextTimer");
  return attempts;
}

/** Each keystroke cancels the pending timeout and arms a new one: only the last one fires. */
function debounce(): number {
  using provider = builder.create();
  let saved = 0;
  let pending: IScheduledHandle | undefined;
  for (let keystroke = 0; keystroke < 500; keystroke++) {
    pending?.dispose();
    pending = provider.scheduler.timers.once({ milliseconds: 300 }, () => saved++);
    provider.clock.moveBy({ milliseconds: 40 });
  }
  provider.clock.moveBy({ milliseconds: 300 });
  return saved;
}

/** Intervals of different periods re-arm while a test walks through ten minutes. */
function polling(): number {
  using provider = builder.create();
  let polls = 0;
  for (const seconds of [1, 2, 3, 5, 10, 15, 30, 60]) {
    for (let copy = 0; copy < 3; copy++)
      provider.scheduler.timers.every({ seconds }, () => polls++);
  }
  for (let step = 0; step < 600; step++) provider.clock.moveBy({ seconds: 1 });
  return polls;
}

/** Each await crosses the host's promise queue. */
async function awaitedWaits(): Promise<number> {
  using provider = builder.create();
  let waited = 0;
  for (let i = 0; i < 200; i++) {
    const done = provider.scheduler.timers.wait({ milliseconds: 25 });
    provider.clock.moveBy({ milliseconds: 25 });
    await done;
    waited++;
  }
  return waited;
}

/** A host waking up: each overdue interval fires once, not once per missed period. */
function intervalsAsleep(): number {
  using provider = builder.create();
  let fired = 0;
  for (let i = 0; i < 200; i++)
    provider.scheduler.timers.every({ seconds: 5 + (i % 50) }, () => fired++);
  for (let wake = 0; wake < 10; wake++) provider.clock.moveBy({ hours: 8 }, { as: "sleep" });
  return fired;
}

/**
 * Clock corrections, back and forth by up to 10 s: only the wall clock moves, so the pending
 * timeouts keep their remaining delay and none fires.
 */
function wallClockJumps(): number {
  using provider = builder.create();
  let fired = 0;
  for (let i = 0; i < 100; i++)
    provider.scheduler.timers.once({ milliseconds: delayOf(i) }, () => fired++);
  for (let i = 0; i < 500; i++) {
    provider.clock.moveBy({ milliseconds: delayOf(i) }, { as: "snap" });
    provider.clock.moveBy({ milliseconds: -delayOf(i) }, { as: "snap" });
  }
  return provider.clock.timestampNow() + fired;
}

function microtasks(): number {
  using provider = builder.create();
  let ran = 0;
  for (let i = 0; i < TIMERS; i++) provider.scheduler.microtasks.queue(() => ran++);
  provider.scheduler.microtasks.drain();
  return ran;
}

function marksAndMeasures(): number {
  using provider = builder.create();
  for (let i = 0; i < 100; i++) {
    provider.timings.mark(`start-${i}`);
    provider.clock.moveBy({ milliseconds: 5 });
    provider.timings.mark(`end-${i}`);
    provider.timings.measure(`step-${i}`, { start: `start-${i}`, end: `end-${i}` });
  }
  return provider.timings.entries().length;
}

/** Months are calendar moves: each one goes through the adapter's date library. */
function monthlyMoves(create: () => IUtcOnlyManualTimeProvider<unknown>): number {
  using provider = create();
  for (let i = 0; i < 120; i++) provider.clock.moveBy({ months: 1 });
  return provider.clock.timestampNow();
}

const TEN_YEARS_LATER = Date.parse("2036-01-05T00:00:00.000Z");

const monthlyMovesPerAdapter = [
  ...utcOnlyAdapters.map(([library, adapter]) => {
    const manual = createTimeProvider(adapter).asManual((options) =>
      options.withInitialTime(START),
    );
    return [library, () => monthlyMoves(() => manual.create())] as const;
  }),
  ...timezoneAdapters.map(([library, adapter]) => {
    const manual = createTimeProvider(adapter)
      .asManual((options) => options.withInitialTime(START))
      .withTimezone(TIMEZONE);
    return [library, () => monthlyMoves(() => manual.create())] as const;
  }),
].map(([library, run]): [string, () => number, number] => [
  `calendar: 120 monthly moves (${library})`,
  run,
  TEN_YEARS_LATER,
]);

defineScenarios({
  timers: [
    ["1000 timeouts: moveTo lastTimer", timeoutsToLastTimer, TIMERS],
    ["1000 timeouts: cancelled before they fire", timeoutsCancelled, 0],
    ["interval: 1000 runs in one moveBy", intervalInOneMove, TIMERS],
    ["recurring backoff: 200 attempts with moveUntil", recurringBackoff, 200],
    ["retry: 100 jobs stepped with moveTo nextTimer", retryJobs, 600],
    ["debounce: 500 re-armed timeouts", debounce, 1],
    // 3 * (600 + 300 + 200 + 120 + 60 + 40 + 20 + 10)
    ["polling: 24 intervals, 600 moves of 1 s", polling, 4050],
    ["wait: 200 awaited one after the other", awaitedWaits, 200],
  ],
  moves: [
    ["sleep: 200 intervals, 10 wake-ups after 8 hours", intervalsAsleep, 2000],
    ["snap: 1000 wall clock jumps with 100 pending timeouts", wallClockJumps, Date.parse(START)],
    ...monthlyMovesPerAdapter,
  ],
  microtasks: [["1000 microtasks: queue and drain", microtasks, TIMERS]],
  timings: [["timings: 100 mark pairs and measures", marksAndMeasures, 300]],
});
