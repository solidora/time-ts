# @solidora/time-addon-compat

[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-addon-compat.svg?cacheSeconds=43200)](https://npmx.dev/package/@solidora/time-addon-compat)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-addon-compat?cacheSeconds=43200)](https://jsr.io/@solidora/time-addon-compat)
[![license](https://img.shields.io/npm/l/@solidora/time-addon-compat?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

<p align="center">
  <a href="https://solidora.github.io">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/solidora-mark-dark.svg">
      <img alt="Solidora" src="https://solidora.github.io/solidora-mark-light.svg" height="128">
    </picture>
  </a>
</p>

## Description

This is the compatibility addon for [`@solidora/time`](https://npmx.dev/package/@solidora/time).  
Extends the library with a `.compat` facade that exposes low-level-like methods signatures - the native-style timer calls, and the `performance` members under `.compat.performance`. Each global keeps its name, so migrating a call is a pure prefix.
This is usefull if you want to migrate your codebase to TimeProvider while keeping your native low-level methods signatures.

This addon is tree-shakable.  
It is split into a default (system/real-time) entry point and a deterministic one, so each import pulls in only the code it needs:

- `@solidora/time-addon-compat` - for a **system** (real time) time provider
  created via `@solidora/time`. Timers run on real native timers.
- `@solidora/time-addon-compat/deterministic` - for a **deterministic**
  time provider (arranged or manual) created via
  `@solidora/time/deterministic`. Timers run against that provider's own simulated clock.

## Usage

```ts
import { createTimeProvider } from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native";
import { addon } from "@solidora/time-addon-compat";
import { addon as deterministicAddon } from "@solidora/time-addon-compat/deterministic";

// System: runs on real native timers, in the provider's local timezone.
const timeProvider = createTimeProvider(adapter).use(addon()).asNative().create();
const handle = timeProvider.compat.setTimeout(() => {
  console.info("Native setTimeout call style");
}, 500);
// ...
timeProvider.compat.clearTimeout(handle);
//same calls for setInterval/clearInterval...

timeProvider.compat.queueMicrotask(() => {
  console.info("Native queueMicrotask call style");
});

// Extra arguments are passed to the callback, as with the native functions.
timeProvider.compat.setTimeout((name) => console.info(`Hello ${name}`), 500, "Ada");

// The performance members sit under .performance, with their native signatures.
timeProvider.compat.performance.mark("request-start");
console.info(timeProvider.compat.performance.now(), timeProvider.compat.performance.timeOrigin);

// Deterministic: runs against the provider's own simulated clock.
const manual = createDeterministicTimeProvider(adapter)
  .use(deterministicAddon())
  .asManual((manual) => manual.withInitialTime("2024-01-01T00:00:00.000Z"))
  .create();
const handle = manual.compat.setTimeout(() => {
  console.info("Native setTimeout call style");
}, 500);
// ...
manual.compat.clearTimeout(handle);
//same calls for setInterval/clearInterval...
```

## Members other addons add

Using `@solidora/time-addon-animation-frame` or `@solidora/time-addon-idle` too, in any order, adds their native-shaped aliases to the same `.compat` facade: `requestAnimationFrame`/`cancelAnimationFrame` and `requestIdleCallback`/`cancelIdleCallback`. Each `cancel*` takes the handle its `request*` returned. The created provider's type has the aliases only when both addons are used; code that receives the provider names them with `WithCompatAnimationFrameAliases` and `WithCompatIdleAliases`:

```ts
import type { IIdleApi, WithIdleApi } from "@solidora/time-addon-idle";
import type { WithCompatApi, WithCompatIdleAliases } from "@solidora/time-addon-compat";

type Provider = WithIdleApi & WithCompatApi<Date> & WithCompatIdleAliases<IIdleApi["request"]>;
```

## Compatibility

[See compatibility](https://solidora.github.io/typescript/#compatibility)

## License

MIT
