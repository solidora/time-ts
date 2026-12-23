/*
  Creating providers: once in an application, and once or more per test in a test suite.
*/
import { createTimeProvider as createSystemTimeProvider } from "@solidora/time";
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter as native } from "@solidora/time-adapter-native";
import { addon as animationFrame } from "@solidora/time-addon-animation-frame/deterministic";
import { addon as compat } from "@solidora/time-addon-compat/deterministic";
import { addon as cron } from "@solidora/time-addon-cron/deterministic";
import { addon as eta } from "@solidora/time-addon-eta/deterministic";
import { addon as idle } from "@solidora/time-addon-idle/deterministic";
import { ISO_INPUTS, START, defineScenarios, keep } from "./harness.ts";

const START_MS = Date.parse(START);

function createAndDisposeSystem(): number {
  using provider = createSystemTimeProvider(native).asNative().create();
  keep(provider);
  return 1;
}

function createAndDisposeManual(): number {
  using provider = createTimeProvider(native)
    .asManual((options) => options.withInitialTime(START))
    .create();
  return provider.clock.timestampNow();
}

/** Each addon attaches and merges its facade on every create(). */
function createAndDisposeWithEveryAddon(): number {
  using provider = createTimeProvider(native)
    .use(animationFrame())
    .use(cron())
    .use(eta())
    .use(idle())
    .use(compat())
    .asManual((options) => options.withInitialTime(START))
    .create();
  // The aliases compat gives the idle addon, merged last.
  keep(provider.compat.requestIdleCallback);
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

defineScenarios({
  providers: [
    ["system provider: create and dispose", createAndDisposeSystem, 1],
    ["manual provider: create and dispose", createAndDisposeManual, START_MS],
    [
      "manual provider with every addon: create and dispose",
      createAndDisposeWithEveryAddon,
      START_MS,
    ],
    ["fixed provider: create and dispose", createAndDisposeFixed, START_MS],
    ["sequence provider: declare and read 100 instants", readSequence, ISO_INPUTS.length],
  ],
});
