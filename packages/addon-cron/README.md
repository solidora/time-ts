[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-addon-cron.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-cron)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-addon-cron?cacheSeconds=43200)](https://jsr.io/@solidora/time-addon-cron)
[![jsr score](https://jsr.io/badges/@solidora/time-addon-cron/score)](https://jsr.io/@solidora/time-addon-cron/score)
[![types](https://img.shields.io/npm/types/@solidora/time-addon-cron?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-cron?activeTab=code)
[![Node.js >=20.4](https://img.shields.io/badge/node-%3E%3D20.4-blue?logo=node.js&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-cron/package.json)
[![Deno >=1.43](https://img.shields.io/badge/deno-%3E%3D1.43-blue?logo=deno&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-cron/package.json)
[![Bun >=1.0.23](https://img.shields.io/badge/bun-%3E%3D1.0.23-blue?logo=bun&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-cron/package.json)
[![module ESM + CJS](https://img.shields.io/badge/module-ESM%20%2B%20CJS-blue?logo=javascript&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-cron/package.json)
[![CodeQL](https://img.shields.io/badge/CodeQL-enabled-blue?logo=github&cacheSeconds=43200)](https://github.com/solidora/time-ts)
[![check](https://github.com/solidora/time-ts/actions/workflows/check.yml/badge.svg)](https://github.com/solidora/time-ts/actions/workflows/check.yml)
[![codecov](https://codecov.io/gh/solidora/time-ts/graph/badge.svg)](https://codecov.io/gh/solidora/time-ts)
[![socket](https://badge.socket.dev/npm/package/@solidora/time-addon-cron/latest)](https://socket.dev/npm/package/@solidora/time-addon-cron)
[![npm downloads](https://img.shields.io/npm/dm/@solidora/time-addon-cron?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-cron)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-cron?activeTab=dependencies)
[![unpacked-size](https://img.shields.io/npm/unpacked-size/@solidora/time-addon-cron?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-addon-cron)
[![minified size](https://img.shields.io/bundlejs/size/@solidora/time-addon-cron?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-addon-cron)
[![openssf best practices](https://www.bestpractices.dev/projects/13697/badge)](https://www.bestpractices.dev/en/projects/13697)
[![license](https://img.shields.io/npm/l/@solidora/time-addon-cron?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

# [@solidora/time ~ Cron Addon](https://github.com/solidora/time-ts)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/time-ts/logo-with-line-dark.svg">
    <img alt="@solidora/time" src="https://solidora.github.io/time-ts/logo-with-line-light.svg" width="172">
  </picture>
</p>

## Description

This is the cron scheduling addon for [`@solidora/time`](https://www.npmjs.com/package/@solidora/time).  
Extends the library with a `scheduler.cron` facade that runs a callback on a schedule described by a
standard 5-field cron expression (`minute hour day-of-month month day-of-week`), evaluated in the
runtime's own local timezone.

The expression parser and next-occurrence calculator are hand-rolled, with zero runtime
dependencies. It supports `*`, single values, `a-b` ranges, `.../n` steps and comma-separated
lists on every field, the usual 3-letter month/day names (`JAN`-`DEC`, `SUN`-`SAT`,
case-insensitive), the `7` Sunday alias, and the POSIX quirk where a match on either
day-of-month or day-of-week counts when both are restricted. It does not support seconds, or the
`L`/`W`/`#` special characters some cron implementations add.

Just like the adapter packages, this addon is tree-shakable.  
It is split into a default (system/real-time) entry point and a deterministic one, so each import pulls in only the code it needs:

- `@solidora/time-addon-cron` - for a **system** (real time) time provider
  created via `@solidora/time`. Schedules run on real native timers.
- `@solidora/time-addon-cron/deterministic` - for a **deterministic**
  time provider (fixed/manual/sequential) created via
  `@solidora/time/deterministic`. Schedules run against that runtime's own
  simulated clock.

## Usage

```ts
import { createTimeProvider } from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-native/deterministic";
import { addon } from "@solidora/time-addon-cron";
import { addon as deterministicAddon } from "@solidora/time-addon-cron/deterministic";

// System: runs on real native timers, in the runtime's local timezone.
const timeProvider = createTimeProvider
  .for(adapter)
  .use(addon)
  .withTimezone("Europe/Paris")
  .create();
const handle = timeProvider.scheduler.cron.schedule("0 9 * * MON-FRI", () =>
  console.log("Good morning!"),
);
// ...
handle.dispose();

// Deterministic: runs against the runtime's own simulated clock.
using manual = createDeterministicTimeProvider
  .for(deterministicAdapter)
  .use(deterministicAddon)
  .asManual()
  .withInitialTime("2024-01-01T00:00:00.000Z")
  .create();
using handle = manual.scheduler.cron.schedule("*/15 * * * *", () =>
  console.log("Every 15 minutes"),
);
manual.clock.moveBy({ minutes: 15 });
```

## JSON schedules

`schedule` also accepts a JSON `ICronSpec` instead of a cron expression string, for callers who'd
rather avoid the positional/symbolic syntax. Each field (`minute`, `hour`, `dayOfMonth`, `month`,
`dayOfWeek`) defaults to every value when omitted, and otherwise accepts a number, a numeric
string (e.g. `"9"`), a name (e.g. `"JAN"`, `"MON"`), a `{ from, to, step? }` range, or an array
mixing any of those. `month` and `dayOfWeek` only accept their own names - giving a day-of-week
name to `hour`, or a month name to `dayOfWeek`, is a compile-time type error, not just a runtime
one:

```ts
timeProvider.scheduler.cron.schedule({ hour: 9, dayOfWeek: ["MON", "WED", "FRI"] }, () =>
  console.log("Good morning!"),
);

timeProvider.scheduler.cron.schedule({ minute: { from: 0, to: 45, step: 15 } }, () =>
  console.log("Every 15 minutes"),
);
```

## Timezones and callbacks that throw

Schedules are read in the runtime's own local timezone, captured when `schedule()` is called - so
a schedule created after `clock.withTimezone(...)` uses the new timezone, while one already
running keeps the timezone it started with. Wall-clock times that a DST transition skips resolve
to the first instant past the gap, and ones it repeats resolve to the earlier of the two.

A cron callback is an ordinary timer callback, so one that throws follows the runtime's usual
rule (see `ITimers`): the exception propagates in a Node-like environment, and is logged in a
browser-like one. Either way that schedule stops, exactly as a `recurring` timer callback that throws
does - catch inside your own callback if a failing run shouldn't end the job.

## Minimum requirements

- TypeScript: 5.2 or later, with `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`
- JavaScript: ES2022, as ESM or CommonJS
- Node.js: `>=20.4.0`, Deno: `>=1.43`, or Bun: `>=1.0.23`

## License

MIT
