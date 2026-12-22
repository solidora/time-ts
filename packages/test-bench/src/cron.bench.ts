/*
  The cron addon: finding the next occurrence on each adapter's calendar, and parsing.
*/
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter as luxon } from "@solidora/time-adapter-luxon";
import { adapter as native } from "@solidora/time-adapter-native";
import { addon as cron, type ICronSpec } from "@solidora/time-addon-cron/deterministic";
import { timezoneAdapters } from "./adapters.ts";
import { START, TIMEZONE, defineScenarios } from "./harness.ts";

/** Every 15 minutes in office hours: 36 runs a day, 5 days a week. */
const OFFICE_HOURS = "*/15 9-17 * * MON-FRI";

/** Each takes a different path: steps, ranges, lists, names, day-of-month/week rule, leap days. */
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
];

const SPECS: ICronSpec[] = [
  { minute: { from: 0, to: 45, step: 15 } },
  { hour: 9, dayOfWeek: ["MON", "WED", "FRI"] },
  { minute: 0, hour: [0, 12], dayOfMonth: { from: 1, to: 7 }, month: ["JAN", "JUL"] },
  { minute: "30", hour: "3", dayOfWeek: "SAT" },
];

const utcBuilder = createTimeProvider(native)
  .use(cron())
  .asManual((options) => options.withInitialTime(START));

function weekUtc(): number {
  using provider = utcBuilder.create();
  let runs = 0;
  provider.scheduler.cron.schedule(OFFICE_HOURS, () => runs++);
  provider.clock.moveBy({ days: 7 });
  return runs;
}

/** In a timezone, each next occurrence is computed on the local calendar. */
function weekLocal(): number {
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

function dayUtc(): number {
  using provider = utcBuilder.create();
  let runs = 0;
  provider.scheduler.cron.schedule("*/15 * * * *", () => runs++);
  provider.clock.moveBy({ days: 1 });
  return runs;
}

const dayPerTimezoneAdapter = timezoneAdapters.map(
  ([library, adapter]): [string, () => number, number] => {
    const builder = createTimeProvider(adapter)
      .use(cron())
      .asManual((options) => options.withInitialTime(START))
      .withTimezone(TIMEZONE);
    const run = () => {
      using provider = builder.create();
      let runs = 0;
      provider.scheduler.cron.schedule("*/15 * * * *", () => runs++);
      provider.clock.moveBy({ days: 1 });
      return runs;
    };
    return [`cron: a day of quarter-hourly runs (${library})`, run, 96];
  },
);

/** Parsing, plus the first next-occurrence search that schedule() runs. */
function scheduleExpressions(): number {
  using provider = utcBuilder.create();
  let scheduled = 0;
  for (const expression of EXPRESSIONS) {
    provider.scheduler.cron.schedule(expression, () => {}).dispose();
    scheduled++;
  }
  return scheduled;
}

function scheduleSpecs(): number {
  using provider = utcBuilder.create();
  let scheduled = 0;
  for (const spec of SPECS) {
    provider.scheduler.cron.schedule(spec, () => {}).dispose();
    scheduled++;
  }
  return scheduled;
}

defineScenarios({
  cron: [
    ["cron: a week of office-hours runs, UTC", weekUtc, 180],
    ["cron: a week of office-hours runs, luxon in a timezone", weekLocal, 180],
    ["cron: a day of quarter-hourly runs (native)", dayUtc, 96],
    ...dayPerTimezoneAdapter,
    ["cron: schedule and cancel 12 expressions", scheduleExpressions, EXPRESSIONS.length],
    ["cron: schedule and cancel 4 JSON specs", scheduleSpecs, SPECS.length],
  ],
});
