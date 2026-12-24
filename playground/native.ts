// Native mode, for production: the real clock and the runtime's own timers.
// Temporal is not in every runtime yet: this adds it when it is missing.
import "temporal-polyfill/global";
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-temporal";
import { retry } from "./retry.ts";

const time = createTimeProvider(adapter).asNative().withHostTimezone().create();

console.log("utcNow      ", time.clock.utcNow().toString());
// localNow uses the timezone of the machine: change it with withTimezone("Europe/Paris").
console.log("localNow    ", time.clock.localNow().toString());
console.log("timestampNow", time.clock.timestampNow());
console.log("monotonicNow", time.clock.monotonicNow());
console.log("convertToUtc", time.converter.convertToUtc("2026-01-01T09:00:00+01:00").toString());

time.timings.mark("start");
await time.scheduler.timers.wait({ milliseconds: 100 });
console.log("measure     ", time.timings.measure("wait", { start: "start" }).duration, "ms");

// The third attempt succeeds: you really wait 3 seconds for it.
let calls = 0;
retry(time, () => ++calls === 3);
