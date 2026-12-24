// Deterministic modes, for tests: the times are the same on every run.
// Temporal is not in every runtime yet: this adds it when it is missing.
import "temporal-polyfill/global";
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-temporal";
import { retry } from "./retry.ts";

// The local timezone of both providers, 14 hours ahead of UTC: the same on every machine.
const timezone = "Pacific/Kiritimati";

// Arranged: you declare the times. Each read of the clock returns the next one.
const arranged = createTimeProvider(adapter)
  .asArranged((arrange) =>
    arrange.withTimeSequence(["2026-01-01T12:00:00Z", "2026-01-01T12:05:00Z"], {
      whenExhausted: "cycle",
    }),
  )
  .withTimezone(timezone)
  .create();

console.log("arranged", arranged.clock.localNow().toString());
console.log("arranged", arranged.clock.localNow().toString());
console.log("arranged", arranged.clock.localNow().toString());

// Manual: the clock only moves when you move it, and runs the timers due on the way.
const manual = createTimeProvider(adapter)
  .asManual((manual) => manual.withInitialTime("2026-01-01T12:00:00Z"))
  .withTimezone(timezone)
  .create();

// The third attempt succeeds, as in native.ts, but without waiting.
let calls = 0;
retry(manual, () => ++calls === 3);

console.log("manual   move by 1 second");
manual.clock.moveBy({ seconds: 1 });
console.log("manual   move to the next timer");
manual.clock.moveTo("nextTimer");
console.log("manual   pending timers:", manual.scheduler.timers.pendingCount);

// The same instant in both timezones: it is already the next day in Kiritimati.
console.log("manual   utcNow  ", manual.clock.utcNow().toString());
console.log("manual   localNow", manual.clock.localNow().toString());
