[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-addon-eta.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-eta)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-addon-eta?cacheSeconds=43200)](https://jsr.io/@solidora/time-addon-eta)
[![jsr score](https://jsr.io/badges/@solidora/time-addon-eta/score)](https://jsr.io/@solidora/time-addon-eta/score)
[![types](https://img.shields.io/npm/types/@solidora/time-addon-eta?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-eta?activeTab=code)
[![Node.js >=20.4](https://img.shields.io/badge/node-%3E%3D20.4-blue?logo=node.js&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-eta/package.json)
[![Deno >=1.43](https://img.shields.io/badge/deno-%3E%3D1.43-blue?logo=deno&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-eta/package.json)
[![Bun >=1.0.23](https://img.shields.io/badge/bun-%3E%3D1.0.23-blue?logo=bun&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-eta/package.json)
[![module ESM + CJS](https://img.shields.io/badge/module-ESM%20%2B%20CJS-blue?logo=javascript&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-eta/package.json)
[![CodeQL](https://img.shields.io/badge/CodeQL-enabled-blue?logo=github&cacheSeconds=43200)](https://github.com/solidora/time-ts)
[![check](https://github.com/solidora/time-ts/actions/workflows/check.yml/badge.svg)](https://github.com/solidora/time-ts/actions/workflows/check.yml)
[![codecov](https://codecov.io/gh/solidora/time-ts/graph/badge.svg)](https://codecov.io/gh/solidora/time-ts)
[![socket](https://badge.socket.dev/npm/package/@solidora/time-addon-eta/latest)](https://socket.dev/npm/package/@solidora/time-addon-eta)
[![npm downloads](https://img.shields.io/npm/dm/@solidora/time-addon-eta?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-eta)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-eta?activeTab=dependencies)
[![unpacked-size](https://img.shields.io/npm/unpacked-size/@solidora/time-addon-eta?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-addon-eta)
[![minified size](https://img.shields.io/bundlejs/size/@solidora/time-addon-eta?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-addon-eta)
[![openssf best practices](https://www.bestpractices.dev/projects/13697/badge)](https://www.bestpractices.dev/en/projects/13697)
[![license](https://img.shields.io/npm/l/@solidora/time-addon-eta?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

# [@solidora/time ~ ETA Addon](https://github.com/solidora/time-ts)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/time-ts/logo-with-line-dark.svg">
    <img alt="@solidora/time" src="https://solidora.github.io/time-ts/logo-with-line-light.svg" width="172">
  </picture>
</p>

## Description

This is the ETA (estimated time of arrival) addon for
[`@solidora/time`](https://www.npmjs.com/package/@solidora/time). Extends the library with an
`.eta` facade that periodically reports progress and a projected completion time for a long-running task.

Three mutually exclusive ways to start a schedule:

- **`withKnownTotal(total)`** - report progress toward a single known total (bytes downloaded,
  rows processed, ...). The completion rate is estimated from reported progress over time, and the
  ETA is projected from that rate.
- **`withStages(stages)`** - the same idea across several weighted stages of one job (e.g.
  download, then process, then finalize), reported as a single overall schedule.
- **`withEstimatedDuration(expectedDurationMilliseconds)`** - no progress signal at all, just a
  rough prior of how long the job usually takes. The ETA is
  `startTime + expectedDurationMilliseconds`, fixed for the life of the schedule.

Progress reporting (`progress()`/`progressTo()`) is pure, O(1) bookkeeping - it never triggers a
notification by itself. Notifications are delivered strictly on the configured interval
(`withNotificationInterval`, defaulting to 1000ms), decoupling how often progress is reported from
how often a consumer is notified.

Just like the adapter packages, this addon is tree-shakable.  
It is split into a default (system/real-time) entry point and a deterministic one, so each import
pulls in only the code it needs:

- `@solidora/time-addon-eta` - for a **system** (real time) time provider created via
  `@solidora/time`. Notifications run on real native timers.
- `@solidora/time-addon-eta/deterministic` - for a **deterministic** `@solidora/time`
  (fixed/manual/sequential) created via `@solidora/time/deterministic`. Notifications run
  against that runtime's own simulated clock.

## Usage

```ts
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-native";
import { addon } from "@solidora/time-addon-eta";

const timeProvider = createTimeProvider.for(adapter).use(addon).create();

const tracker = timeProvider.eta
  .estimate()
  .withKnownTotal(1_000_000) // bytes
  .withNotificationInterval(500)
  .start((snapshot) => {
    console.log(`${snapshot.percentage.toFixed(1)}% - ETA ${snapshot.eta}`);
  });

tracker.progress(65_536); // a chunk just arrived
// ...
tracker.done(); // one final notification, snapped to 100%
```

## Multi-stage schedules

`withStages` tracks several stages of one job as a single overall schedule. Each stage declares
its own `total` (in whatever unit fits that stage - bytes, then rows, then steps) and a `weight`
relative to the other stages, normalized by dividing by their sum (not required to sum to any
particular total):

```ts
const tracker = timeProvider.eta
  .estimate()
  .withStages([
    { weight: 2, total: downloadBytes }, // twice as significant as what follows
    { weight: 1, total: processRows },
  ])
  .start((snapshot) => {
    // stageCompleted/stageTotal/stagePercentage are local to the current stage (its own unit) -
    // a per-stage progress bar. rate/eta/remainingMilliseconds are overall, weighted across every
    // stage.
    console.log(`stage ${snapshot.currentStageIndex + 1}/${snapshot.stageCount}`);
  });

tracker.progressTo(downloadBytes); // finish the download stage
tracker.nextStage(); // move on to processing, progress resets to 0
tracker.progress(1);
```

Different stages can use different raw units, which can't be meaningfully summed into one figure -
so a staged snapshot's fields deliberately don't share names with a non-staged one:
`stageCompleted`/`stageTotal`/`stageRemaining`/`stagePercentage` stay local to whichever stage is
current, while `rate`/`eta`/`remainingMilliseconds` are weighted across every stage
(unit-less/normalized figures, which _can_ be combined), answering "when does the whole job
finish" rather than just the current stage.

## Estimating a completion rate

`withAlgorithm` picks how the completion rate is derived from reported progress (defaults to
`"windowed"`):

- `"complete"` - averaged over the entire tracked history, from the start. Simple and stable, but
  a slow start (or a mid-run change of pace) permanently drags the estimate.
- `"windowed"` - averaged over only the most recently reported progress, discarding older samples.
  Reacts to a change in pace faster than `"complete"`.
- `"smoothed"` - a continuously blended running average, weighted toward more recent reports
  without discarding older ones outright.

`rate` itself is always a fraction of the whole job (0-1) per millisecond, never scaled to the
tracked unit - that's what lets a multi-stage schedule combine stages using different units into
one figure.

## Ending a schedule

- **`done()`** - marks the job complete. The final notification reports 100% regardless of the
  last reported amount, and no further notifications follow.
- **`abandon()`** - calls off tracking without completing it. The final notification reports
  whatever progress was last recorded, as-is, with `eta`/`remainingMilliseconds` unset - there's
  nothing left to project forward. `rate` stays set to the last measured pace.

Both are idempotent: calling either again after a schedule has already ended is a no-op.

## Minimum requirements

- TypeScript: 5.2 or later, with `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`
- JavaScript: ES2022, as ESM or CommonJS
- Node.js: `>=20.4.0`, Deno: `>=1.43`, or Bun: `>=1.0.23`

## License

MIT
