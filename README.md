# @solidora/time

[![npm](https://img.shields.io/npm/v/@solidora%2Ftime.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time)
[![jsr](https://img.shields.io/jsr/v/@solidora/time?cacheSeconds=43200)](https://jsr.io/@solidora/time)
[![jsr score](https://jsr.io/badges/@solidora/time/score)](https://jsr.io/@solidora/time/score)
[![types](https://img.shields.io/npm/types/@solidora/time?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time?activeTab=code)
[![Node.js >=20.4](https://img.shields.io/badge/node-%3E%3D20.4-blue?logo=node.js&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/core/package.json)
[![Deno >=1.43](https://img.shields.io/badge/deno-%3E%3D1.43-blue?logo=deno&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/core/package.json)
[![Bun >=1.0.23](https://img.shields.io/badge/bun-%3E%3D1.0.23-blue?logo=bun&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/core/package.json)
[![module ESM + CJS](https://img.shields.io/badge/module-ESM%20%2B%20CJS-blue?logo=javascript&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/core/package.json)
[![CodeQL](https://img.shields.io/badge/CodeQL-enabled-blue?logo=github&cacheSeconds=43200)](https://github.com/solidora/time-ts)
[![check](https://github.com/solidora/time-ts/actions/workflows/push.yml/badge.svg)](https://github.com/solidora/time-ts/actions/workflows/push.yml)
[![codecov](https://codecov.io/gh/solidora/time-ts/graph/badge.svg)](https://codecov.io/gh/solidora/time-ts)
[![tests](https://img.shields.io/endpoint?url=https://gist.githubusercontent.com/jaenyf/5c996e614c598efb1231d96c28444493/raw/time-provider-tests-count-badge.json&cacheSeconds=43200)](https://github.com/solidora/time-ts/actions/workflows/push.yml)
[![mutation score](https://img.shields.io/endpoint?url=https://gist.githubusercontent.com/jaenyf/5c996e614c598efb1231d96c28444493/raw/time-provider-mutation-score-badge.json&cacheSeconds=43200)](https://github.com/solidora/time-ts/actions/workflows/push.yml)
[![CRAP score](https://img.shields.io/endpoint?url=https://gist.githubusercontent.com/jaenyf/5c996e614c598efb1231d96c28444493/raw/time-provider-crap-score-badge.json&cacheSeconds=43200)](https://github.com/solidora/time-ts/actions/workflows/push.yml)
[![socket](https://badge.socket.dev/npm/package/@solidora/time/latest)](https://socket.dev/npm/package/@solidora/time)
[![npm downloads](https://img.shields.io/npm/dm/@solidora/time?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time?activeTab=dependencies)
[![unpacked-size](https://img.shields.io/npm/unpacked-size/@solidora/time?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime)
[![minified size](https://img.shields.io/bundlejs/size/@solidora/time?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime)
[![openssf best practices](https://www.bestpractices.dev/projects/13697/badge)](https://www.bestpractices.dev/en/projects/13697)
[![license](https://img.shields.io/npm/l/@solidora/time?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/time-ts/logo-with-line-dark.svg">
    <img alt="@solidora/time" src="https://solidora.github.io/time-ts/logo-with-line-light.svg" width="172">
  </picture>
</p>

<div align="center">
   <small>Tree-shakable</small>&nbsp;&nbsp;&nbsp;<b>·</b>&nbsp;&nbsp;
   <small>Zero runtime dependencies</small>&nbsp;&nbsp;&nbsp;<b>·</b>&nbsp;&nbsp;
   <small>DI-friendly</small>&nbsp;&nbsp;&nbsp;<b>·</b>&nbsp;&nbsp;
   <small>Type-safe</small>&nbsp;&nbsp;&nbsp;<b>·</b>&nbsp;&nbsp;
   <small>Deterministic timers</small>&nbsp;&nbsp;&nbsp;<b>·</b>&nbsp;&nbsp;
   <small>Four clock strategies</small>&nbsp;&nbsp;&nbsp;<b>·</b>&nbsp;&nbsp;
   <small>UTC or local time</small>&nbsp;&nbsp;&nbsp;<b>·</b>&nbsp;&nbsp;
   <small>Date-library agnostic</small>&nbsp;&nbsp;&nbsp;<b>·</b>&nbsp;&nbsp;
   <small>Modular & extensible</small>
</div>

## Solid clock. Own time. Better tests.

`@solidora/time` is a plain and [DI-friendly](https://solidora.github.io/time-ts/dependency-injection/) object that can be used to improve time-related code testability.

Ready to use, fully deterministic in tests, date-library agnostic and [several times faster](https://github.com/solidora/time-ts/blob/main/BENCHMARK.md) than Jest or Sinon fake timers.
Bring your own [date library](#available-adapters), and extend it with [addons](#available-addons)!

[Compare it to Jest fake timers](https://solidora.github.io/time-ts/guide/vs-jest) or [compare it to Sinon fake timers](https://solidora.github.io/time-ts/guide/vs-sinon).

_Note: Non-baseline or additional features are available as [addons](#available-addons)._

## Philosophy

`@solidora/time` makes time an explicit, injectable dependency: a single object exposing a clock, a converter, a scheduler, and timings, swappable per call site.

Time is scoped per call site and never leaks into unrelated code, making tests deterministic by design. In a test, time only moves when your test moves it, and only inside the test that moves it. No global patch, no restore or cleanup step.

Your codebase is decoupled from any date library or environment's timers, allowing you to get rid of any global fake-timer libraries.

## Features

- **Four clock strategies**: system, manual, sequential and fixed - same API for production and tests.
- **Time flow and wall clock steps**: make time flow, simulate a host sleep or a wall-clock correction. Also step from timer to timer.
- **Deterministic timers**: driven by the clock strategy and run synchronously.
- **Date-library agnostic**: choose between multiple [date library adapters](#available-adapters) or bring your own. Your code keeps working with the date type it already uses.
- **Timezone support**: backed by the underlying library of your choice.
- **Tree-shakable**: no deterministic runtimes bundled when not imported.
- **Extensible**: add features with ready-made [addons](#available-addons), or write your own.
- **Zero runtime dependencies** in `@solidora/time`.

## Install

```bash
npm install @solidora/time @solidora/time-adapter-native
```

Swap `adapter-native` for `adapter-dayjs`, `adapter-luxon`, `adapter-moment`, `adapter-moment-timezone`, or `adapter-temporal` depending on the date library you use.

## Usage

```typescript
// PROD: import the default production runtime
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-native";

// create a production runtime
const timeProvider = createTimeProvider.for(adapter).create();

class UserService {
  constructor(private readonly timeProvider: ITimeProvider<Date>) {}

  createUser() {
    return { createdAt: this.timeProvider.clock.utcNow() };
  }
}
```

```typescript
// TEST: import the deterministic runtime
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native/deterministic";

// create a deterministic runtime
it("sets the creation date to now", () => {
  const now = "2026-01-01T00:00:00.000Z";
  using timeProvider = createTimeProvider.for(adapter).asManual().withInitialTime(now).create();

  expect(new UserService(timeProvider).createUser().createdAt).toEqual(new Date(now));
});
```

Similar idea for timers, closer to a real service - a retry/backoff loop injected with the time provider, unaware of which strategy backs it:

```typescript
// PROD: a retry/backoff service, injected with the real time provider
class RetryingOperation {
  constructor(private readonly timeProvider: ITimeProvider<Date>) {}

  run(operation: () => boolean, onGiveUp: () => void, maxAttempts = 3) {
    let attempt = 0;
    this.timeProvider.scheduler.timers.recurring(() => {
      attempt++;
      if (operation()) return false; // succeeded, stop retrying
      if (attempt >= maxAttempts) {
        onGiveUp();
        return false;
      }
      return { seconds: attempt }; // failed, backoff: 1s, 2s, 3s...
    });
  }
}

new RetryingOperation(timeProvider).run(sendRequest, pageOnCallEngineer);
```

```typescript
// TEST: same service, injected with a manual provider instead
describe("RetryingOperation ~ run", () => {
  it("retries until it succeeds", () => {
    using timeProvider = createTimeProvider.for(adapter).asManual().create();
    let attempts = 0;
    let gaveUp = false;
    new RetryingOperation(timeProvider).run(
      () => ++attempts === 3, // succeeds on the 3rd try
      () => (gaveUp = true),
    );

    timeProvider.clock.moveBy({ seconds: 1 }); // 2nd attempt
    timeProvider.clock.moveBy({ seconds: 2 }); // 3rd attempt, succeeds

    expect(attempts).toBe(3);
    expect(gaveUp).toBe(false);
  });
});
```

## Clock strategies

| Strategy   | Behavior                              | Typical use                               | Note                                |
| ---------- | ------------------------------------- | ----------------------------------------- | ----------------------------------- |
| System     | Real time, real timers                | Production                                |                                     |
| Fixed      | Always the same instant               | Deterministic frozen single-instant tests | Timers never fire                   |
| Manual     | Advances only when told to            | Simulations, timer/retry logic tests      |                                     |
| Sequential | Returns a predefined instant sequence | Tests asserting on changing timestamps    | Time reads move to the next instant |

```typescript
createTimeProvider.for(adapter).asFixed().withFixedTime("2026-01-01T00:00Z").create();
createTimeProvider.for(adapter).asManual().withInitialTime("2026-01-01T00:00Z").create();
createTimeProvider
  .for(adapter)
  .asSequential()
  .withSequentialTime("2026-01-01T00:01Z")
  .withSequentialTime(1767225720000)
  .create();
```

> **Manual and sequential clocks run synchronously.** A due timer callback fires in-line, as a direct side effect of the call that made it due (and not on a real event-loop tick). This is what makes them deterministic without `await`, but it also means call ordering can differ subtly from a real async run.

## Addons vs. Adapters

Within the scope of this library, these two terms refer to different concepts.

- An **adapter** allows you to connect your preferred date library to the `@solidora/time` core library without adding any new functionality. Its sole purpose is to bridge the two libraries.
- An **addon**, as the name suggests, extends the library by introducing new functionality or enhancing existing facades.

### Available addons

- [Animation-frame API addon](https://www.npmjs.com/package/@solidora/time-addon-animation-frame) - access browser-specific animation frame timers
- [Compat addon](https://www.npmjs.com/package/@solidora/time-addon-compat) - keep calling native-style setTimeout/setInterval/queueMicrotask/performance while you migrate
- [Cron addon](https://www.npmjs.com/package/@solidora/time-addon-cron) - schedule recurring callbacks with the cron syntax or a JSON-friendlier one
- [ETA addon](https://www.npmjs.com/package/@solidora/time-addon-eta) - get the ETA (estimated time of arrival) for a task by notifying its progression
- [Idle addon](https://www.npmjs.com/package/@solidora/time-addon-idle) - run callbacks when the host reports itself idle, drained on demand on a deterministic clock

### Available adapters

- [Day.js adapter](https://www.npmjs.com/package/@solidora/time-adapter-dayjs) - use Day.js Dayjs objects
- [Luxon adapter](https://www.npmjs.com/package/@solidora/time-adapter-luxon) - use Luxon DateTime objects
- [Moment.js adapter](https://www.npmjs.com/package/@solidora/time-adapter-moment) - use Moment.js Moment objects
- [Moment.js (with timezones) adapter](https://www.npmjs.com/package/@solidora/time-adapter-moment-timezone) - use Moment.js Moment objects with local time or time zone support
- [Native JS Date adapter](https://www.npmjs.com/package/@solidora/time-adapter-native) - use native JS Date objects
- [Temporal adapter](https://www.npmjs.com/package/@solidora/time-adapter-temporal) - use Temporal ZonedDateTime objects

## Baseline API

Every time provider exposes the same four-part surface:

```typescript
interface ITimeProvider<TDate> extends IHasAbortSignal, IDisposable {
  clock: IClock<TDate>; // localNow, utcNow, timestampNow, monotonicNow, withTimezone
  converter: IConverter<TDate>; // convertToUtc, convertToLocal
  scheduler: IScheduler; // timers (once, every, recurring, wait), microtasks
  timings: ITimings; // mark, measure, entries, clear
}
```

`clock` gives the current time: as a timestamp, as a monotonic value, or as a UTC or local date in your date library's type.

`converter` turns a string, a timestamp or a date into a UTC (or local) date of your date library's type.

`scheduler` is where everything that schedules a callback to run later sits, timers included.

`timings` holds performance marks and measures. Monotonic time and its origin stay on `clock`.

_Note: **idle callbacks** and **animation-frame requests** are available as [addons](#available-addons) that extend the `scheduler` facet._

## Learn more

- [Guide](https://solidora.github.io/time-ts/guide/) - Read the guide
- [API](https://solidora.github.io/time-ts/api/) - Browse the library API
- [ARCHITECTURE.md](https://github.com/solidora/time-ts/blob/main/ARCHITECTURE.md) - how the packages fit together, the adapter/addon model, why native `Date` and plain Moment.js are UTC-only.
- [CONTRIBUTING.md](https://github.com/solidora/.github/blob/main/CONTRIBUTING.md) - reporting bugs/features, workflow, releases (shared by every solidora repository).
- [DEVELOPMENT.md](https://github.com/solidora/time-ts/blob/main/DEVELOPMENT.md) - development setup and commands for this repository.
- [BENCHMARK.md](https://github.com/solidora/time-ts/blob/main/BENCHMARK.md) - faster than Jest/Sinon fake timers.
- Per-package README (`packages/<name>/README.md`) for adapter-specific notes.
- [CHANGELOG.md](https://github.com/solidora/time-ts/blob/main/CHANGELOG.md) - changes log from the core library and all adapters.

## Minimum requirements

- TypeScript: 5.2 or later, with `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`
- JavaScript: ES2022, as ESM or CommonJS
- Node.js: `>=20.4.0`, Deno: `>=1.43`, or Bun: `>=1.0.23`

## License

[MIT](./LICENSE)
