/**
 * The deterministic timers: how a test suite drives code that schedules work. Each scenario is a
 * pattern application code uses, run on a manual provider over the native adapter, so the cost is
 * core's due heap, clock moves and microtask queue, not a date library.
 */
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native";
import { asyncBenchmark, benchmark, pseudoRandom } from "./harness.ts";

const manual = () =>
  createTimeProvider(adapter)
    .asManual((options) => options.withInitialTime("2026-01-05T08:00:00.000Z"))
    .create();
type Manual = ReturnType<typeof manual>;
const dispose = (provider: Manual) => provider.dispose();

// Each keystroke cancels the pending timeout and arms a new one: the heap fills with cancelled
// entries, which it has to skip and compact.
benchmark("debounce: 500 keystrokes re-arm a 300ms timeout", {
  setup: manual,
  run: ({ clock, scheduler }) => {
    let saved = 0;
    let pending: { dispose(): void } | undefined;
    for (let keystroke = 0; keystroke < 500; keystroke++) {
      pending?.dispose();
      pending = scheduler.timers.once({ milliseconds: 300 }, () => saved++);
      clock.moveBy({ milliseconds: 40 });
    }
    clock.moveBy({ milliseconds: 300 });
    return saved;
  },
  check: (saved) => saved === 1,
  teardown: dispose,
});

// Intervals of different periods re-arm themselves while the clock moves in small steps, as a
// polling client does through a test that walks through time.
benchmark("polling: 24 intervals of 1s to 60s, 600 moves of 1s", {
  setup: manual,
  run: ({ clock, scheduler }) => {
    let polls = 0;
    for (const seconds of [1, 2, 3, 5, 10, 15, 30, 60]) {
      for (let copy = 0; copy < 3; copy++) scheduler.timers.every({ seconds }, () => polls++);
    }
    for (let step = 0; step < 600; step++) clock.moveBy({ seconds: 1 });
    return polls;
  },
  // 3 * (600 + 300 + 200 + 120 + 60 + 40 + 20 + 10)
  check: (polls) => polls === 4050,
  teardown: dispose,
});

// Recurring timers whose delay doubles after each failed attempt, run to completion by
// moveUntil(), which counts and steps through every next due time.
benchmark("retry: 100 jobs with exponential backoff, run by moveUntil", {
  setup: manual,
  run: ({ clock, scheduler }) => {
    let attempts = 0;
    for (let job = 0; job < 100; job++) {
      let delay = 100 + job;
      let left = 6;
      scheduler.timers.recurring(() => {
        attempts++;
        if (--left === 0) return false;
        delay *= 2;
        return { milliseconds: delay };
      });
    }
    clock.moveUntil("noTimers");
    return attempts;
  },
  check: (attempts) => attempts === 600,
  teardown: dispose,
});

// Timeouts registered in random order: the heap orders them on insert, then one move fires them
// all in time order.
benchmark("ordering: 1000 timeouts with scattered delays, fired by one move", {
  setup: manual,
  run: ({ clock, scheduler }) => {
    const random = pseudoRandom(42);
    let last = 0;
    let inOrder = 0;
    for (let index = 0; index < 1000; index++) {
      scheduler.timers.once({ milliseconds: 1 + Math.floor(random() * 60_000) }, () => {
        const now = clock.timestampNow();
        if (now >= last) inOrder++;
        last = now;
      });
    }
    clock.moveBy({ minutes: 1 });
    return inOrder;
  },
  check: (inOrder) => inOrder === 1000,
  teardown: dispose,
});

// A sleep move fires each overdue interval once, as a host waking up does, instead of once per
// missed period: the coalescing path of the heap.
benchmark("sleep: 200 intervals, 10 wake-ups after 8 hours asleep", {
  setup: manual,
  run: ({ clock, scheduler }) => {
    let fired = 0;
    for (let index = 0; index < 200; index++) {
      scheduler.timers.every({ seconds: 5 + (index % 50) }, () => fired++);
    }
    for (let wake = 0; wake < 10; wake++) clock.moveBy({ hours: 8 }, { as: "sleep" });
    return fired;
  },
  check: (fired) => fired === 2000,
  teardown: dispose,
});

// Promise-like continuations: each timer queues microtasks, which run before the next timer fires.
benchmark("microtasks: 500 timeouts each queue 3 continuations", {
  setup: manual,
  run: ({ clock, scheduler }) => {
    let continuations = 0;
    const continuation = () => continuations++;
    for (let index = 0; index < 500; index++) {
      scheduler.timers.once({ milliseconds: 1 + (index % 100) }, () => {
        scheduler.microtasks.queue(continuation);
        scheduler.microtasks.queue(() => scheduler.microtasks.queue(continuation));
        scheduler.microtasks.queue(continuation);
      });
    }
    clock.moveBy({ milliseconds: 100 });
    return continuations;
  },
  check: (continuations) => continuations === 1500,
  teardown: dispose,
});

// An async test awaiting the provider's own wait(): each await crosses the host's promise queue.
asyncBenchmark("async: await wait() 200 times, each released by a move", {
  setup: manual,
  run: async ({ clock, scheduler }) => {
    let waited = 0;
    for (let index = 0; index < 200; index++) {
      const done = scheduler.timers.wait({ milliseconds: 25 });
      clock.moveBy({ milliseconds: 25 });
      await done;
      waited++;
    }
    return waited;
  },
  check: (waited) => waited === 200,
  teardown: dispose,
});
