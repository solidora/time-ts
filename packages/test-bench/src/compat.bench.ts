/*
  The compat addon: code written against the native timer globals, on a manual provider.
*/
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter as native } from "@solidora/time-adapter-native";
import { addon as compat } from "@solidora/time-addon-compat/deterministic";
import { START, defineScenarios, delayOf } from "./harness.ts";

const builder = createTimeProvider(native)
  .use(compat())
  .asManual((options) => options.withInitialTime(START));

function timeouts(): number {
  using provider = builder.create();
  let fired = 0;
  for (let i = 0; i < 1000; i++) {
    const handle = provider.compat.setTimeout(() => fired++, delayOf(i));
    if (i % 2 === 0) provider.compat.clearTimeout(handle);
  }
  provider.clock.moveBy({ seconds: 10 });
  return fired;
}

/** 100 intervals of 100 ms, half of them cleared after 5 runs, over 1 s. */
function intervals(): number {
  using provider = builder.create();
  let fired = 0;
  const handles = [];
  for (let i = 0; i < 100; i++) handles.push(provider.compat.setInterval(() => fired++, 100));
  provider.clock.moveBy({ milliseconds: 500 });
  for (let i = 0; i < 100; i += 2) provider.compat.clearInterval(handles[i]);
  provider.clock.moveBy({ milliseconds: 500 });
  return fired;
}

/** Each timeout queues a microtask, which runs before the next timeout. */
function microtasks(): number {
  using provider = builder.create();
  let ran = 0;
  for (let i = 0; i < 500; i++)
    provider.compat.setTimeout(() => provider.compat.queueMicrotask(() => ran++), 1 + (i % 100));
  provider.clock.moveBy({ milliseconds: 100 });
  return ran;
}

/** Instrumented code: marks and a measure per step, then queries by type and by name. */
function performanceMembers(): number {
  using provider = builder.create();
  const { performance } = provider.compat;
  for (let i = 0; i < 100; i++) {
    performance.mark("start");
    provider.clock.moveBy({ milliseconds: 5 });
    performance.mark("end");
    performance.measure("step", "start", "end");
  }
  const measured = performance.getEntriesByType("measure").length;
  const named = performance.getEntriesByName("start", "mark").length;
  performance.clearMarks();
  return measured + named + performance.getEntries().length + performance.now();
}

defineScenarios({
  compat: [
    ["compat: 1000 setTimeout, half cleared", timeouts, 500],
    ["compat: 100 setInterval, half cleared", intervals, 750],
    ["compat: 500 queueMicrotask from timeouts", microtasks, 500],
    ["compat: performance marks and measures", performanceMembers, 800],
  ],
});
