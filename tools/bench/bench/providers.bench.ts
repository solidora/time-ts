/**
 * Building providers and reading their clocks: what every test pays to set up, and what
 * production code pays on each read of the system clock.
 */
import { createTimeProvider as createSystemTimeProvider } from "@solidora/time";
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native";
import { addon as animationFrame } from "@solidora/time-addon-animation-frame/deterministic";
import { addon as compat } from "@solidora/time-addon-compat/deterministic";
import { addon as cron } from "@solidora/time-addon-cron/deterministic";
import { addon as eta } from "@solidora/time-addon-eta/deterministic";
import { addon as idle } from "@solidora/time-addon-idle/deterministic";
import { benchmark } from "./harness.ts";

// A test suite's beforeEach: the whole builder chain with every addon, then the provider's
// disposal. Addons attach and merge their facades on every create().
benchmark("setup: build, create and dispose 50 manual providers with every addon", {
  setup: () => undefined,
  run: () => {
    let created = 0;
    for (let index = 0; index < 50; index++) {
      const provider = createTimeProvider(adapter)
        .use(animationFrame())
        .use(cron())
        .use(eta())
        .use(idle())
        .use(compat())
        .asManual((options) => options.withInitialTime(index * 1000))
        .create();
      if (provider.compat.requestIdleCallback !== undefined) created++;
      provider.dispose();
    }
    return created;
  },
  check: (created) => created === 50,
});

// The production hot path: the system provider reads the host clock through the adapter.
benchmark("system clock: 1000 reads of timestamp, monotonic time and UTC date", {
  setup: () => createSystemTimeProvider(adapter).asNative().create(),
  run: ({ clock }) => {
    let increasing = 0;
    let previous = 0;
    for (let index = 0; index < 1000; index++) {
      const timestamp = clock.timestampNow();
      clock.monotonicNow();
      clock.utcNow();
      if (timestamp >= previous) increasing++;
      previous = timestamp;
    }
    return increasing;
  },
  check: (increasing) => increasing === 1000,
  teardown: (provider) => provider.dispose(),
});

// An arranged clock that moves to the next scripted time on each date read.
benchmark("sequence: read 1000 arranged UTC dates", {
  setup: () =>
    createTimeProvider(adapter)
      .asArranged((arrange) =>
        arrange.withTimeSequence(
          Array.from({ length: 1000 }, (_, index) => 1_767_225_600_000 + index * 1000),
        ),
      )
      .create(),
  run: ({ clock }) => {
    let sum = 0;
    for (let index = 0; index < 1000; index++) {
      sum += clock.utcNow().getTime() - 1_767_225_600_000;
    }
    return sum;
  },
  // 1000 * sum(0..999)
  check: (sum) => sum === 499_500_000,
  teardown: (provider) => provider.dispose(),
});

// Instrumented request handling: a start and an end mark per request, a measure between them,
// then a query and a clear by kind.
benchmark("timings: 200 requests marked, measured, queried and cleared", {
  setup: () => createTimeProvider(adapter).asManual().create(),
  run: ({ clock, timings }) => {
    for (let request = 0; request < 200; request++) {
      timings.mark(`request-${request}:start`);
      clock.moveBy({ milliseconds: 1 + (request % 7) });
      timings.mark(`request-${request}:end`);
      timings.measure(`request-${request}`, {
        start: `request-${request}:start`,
        end: `request-${request}:end`,
      });
    }
    let total = 0;
    for (const entry of timings.entries({ kind: "measure" })) total += entry.duration;
    timings.clear({ kind: "mark" });
    return total + timings.entries().length;
  },
  // durations: 1..7 repeated (28 per 7 requests); 200 measures remain after clearing the marks
  check: (result) => result === 28 * 28 + 1 + 2 + 3 + 4 + 200,
  teardown: (provider) => provider.dispose(),
});
