[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-addon-idle.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-idle)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-addon-idle?cacheSeconds=43200)](https://jsr.io/@solidora/time-addon-idle)
[![jsr score](https://jsr.io/badges/@solidora/time-addon-idle/score)](https://jsr.io/@solidora/time-addon-idle/score)
[![types](https://img.shields.io/npm/types/@solidora/time-addon-idle?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-idle?activeTab=code)
[![Node.js >=20.4](https://img.shields.io/badge/node-%3E%3D20.4-blue?logo=node.js&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-idle/package.json)
[![Deno >=1.43](https://img.shields.io/badge/deno-%3E%3D1.43-blue?logo=deno&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-idle/package.json)
[![Bun >=1.0.23](https://img.shields.io/badge/bun-%3E%3D1.0.23-blue?logo=bun&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-idle/package.json)
[![module ESM + CJS](https://img.shields.io/badge/module-ESM%20%2B%20CJS-blue?logo=javascript&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-idle/package.json)
[![CodeQL](https://img.shields.io/badge/CodeQL-enabled-blue?logo=github&cacheSeconds=43200)](https://github.com/solidora/time-ts)
[![check](https://github.com/solidora/time-ts/actions/workflows/check.yml/badge.svg)](https://github.com/solidora/time-ts/actions/workflows/check.yml)
[![codecov](https://codecov.io/gh/solidora/time-ts/graph/badge.svg)](https://codecov.io/gh/solidora/time-ts)
[![socket](https://badge.socket.dev/npm/package/@solidora/time-addon-idle/latest)](https://socket.dev/npm/package/@solidora/time-addon-idle)
[![npm downloads](https://img.shields.io/npm/dm/@solidora/time-addon-idle?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-idle)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-idle?activeTab=dependencies)
[![unpacked-size](https://img.shields.io/npm/unpacked-size/@solidora/time-addon-idle?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-addon-idle)
[![minified size](https://img.shields.io/bundlejs/size/@solidora/time-addon-idle?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-addon-idle)
[![openssf best practices](https://www.bestpractices.dev/projects/13697/badge)](https://www.bestpractices.dev/en/projects/13697)
[![license](https://img.shields.io/npm/l/@solidora/time-addon-idle?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

# [@solidora/time ~ Idle Addon](https://github.com/solidora/time-ts)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/time-ts/logo-with-line-dark.svg">
    <img alt="@solidora/time" src="https://solidora.github.io/time-ts/logo-with-line-light.svg" width="172">
  </picture>
</p>

## Description

This is the [Idle](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestIdleCallback) addon for [`@solidora/time`](https://www.npmjs.com/package/@solidora/time).  
It adds a `scheduler.idle` facade exposing the idle callback API (`request`, cancelled via `dispose()` on the returned handle), beside the `scheduler.timers` and `scheduler.microtasks` that core already provides.

Just like the adapter packages, this addon is tree-shakable.  
It is split into a default (system/real-time) entry point and a deterministic one, so each import pulls in only the code it needs:

- `@solidora/time-addon-idle` - for a **system** (real time) time provider
  created via `@solidora/time`. `.scheduler.idle.request` passes through to the real
  `requestIdleCallback`, or throws a clear error when the host has no native equivalent (e.g.
  Safari) - `cancelIdleCallback` itself stays an internal detail; cancel by calling `dispose()` on
  the handle `.scheduler.idle.request` returns.
- `@solidora/time-addon-idle/deterministic` - for a **deterministic**
  time provider (fixed/manual/sequential) created via
  `@solidora/time/deterministic`. Requests made through `.scheduler.idle.request` stay
  pending until a test declares the runtime idle via `.scheduler.idle.drain()`.

## Usage

```ts
import { createTimeProvider } from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-native/deterministic";
import { addon } from "@solidora/time-addon-idle";
import { addon as deterministicAddon } from "@solidora/time-addon-idle/deterministic";

// System: real requestIdleCallback under the hood (or a clear error if not available)
const timeProvider = createTimeProvider.for(adapter).use(addon).create();
timeProvider.scheduler.idle.request(() => console.log("Idle!"));

// Deterministic: requests stay pending until you declare the runtime idle
const manual = createDeterministicTimeProvider
  .for(deterministicAdapter)
  .use(deterministicAddon)
  .asManual()
  .create();
manual.scheduler.idle.request(() => console.log("Idle!"));
manual.scheduler.idle.drain(); // the idle callback runs here

// Like the native API, a callback receives a deadline and a request takes a timeout
manual.scheduler.idle.request((deadline) => console.log(deadline.didTimeout), { timeout: 1000 });
manual.clock.moveBy({ seconds: 1 }); // true: still pending at its timeout, so it ran anyway
```

### Simulated idle periods

There is no such thing as a real idle period on a deterministic runtime - unlike a timeout,
nothing about elapsed simulated time says the runtime has spare capacity - so `request()` just
registers the callback under this addon's own tag in the runtime's shared due-heap. Clock moves and
reads never fire it on their own; only `drain()` does, by retrieving up to `maxCount`
pending requests (oldest first) directly through that tag - without scanning any other pending
timer/interval/recurring entry sharing the heap:

```ts
manual.scheduler.timers.once({ milliseconds: 50 }, () => console.log("Busy!"));
manual.scheduler.idle.request(() => console.log("Idle!"));
manual.clock.moveBy({ milliseconds: 50 }); // "Busy!" - the idle request is still pending
manual.scheduler.idle.drain(); // "Idle!"
```

Omit `maxCount` to run everything currently pending, or pass it to cap how much idle work a
single idle period allows through:

```ts
manual.scheduler.idle.request(() => console.log("first"));
manual.scheduler.idle.request(() => console.log("second"));
manual.scheduler.idle.drain(1); // "first" - "second" stays pending for the next drain
```

## With the compat addon

Compose [`@solidora/time-addon-compat`](https://www.npmjs.com/package/@solidora/time-addon-compat) **before** this addon and its `.compat` facade also gets `requestIdleCallback`/`cancelIdleCallback`, delegating to `request` and to the handle's `dispose()`. They are declared as an optional `compat?` on `WithIdleApi`, since they are only there when both addons are composed.

## Minimum requirements

- TypeScript: 5.2 or later, with `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`
- JavaScript: ES2022, as ESM or CommonJS
- Node.js: `>=20.4.0`, Deno: `>=1.43`, or Bun: `>=1.0.23`

## License

MIT
