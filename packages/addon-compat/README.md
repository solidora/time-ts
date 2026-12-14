[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-addon-compat.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-compat)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-addon-compat?cacheSeconds=43200)](https://jsr.io/@solidora/time-addon-compat)
[![jsr score](https://jsr.io/badges/@solidora/time-addon-compat/score)](https://jsr.io/@solidora/time-addon-compat/score)
[![types](https://img.shields.io/npm/types/@solidora/time-addon-compat?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-compat?activeTab=code)
[![Node.js >=20.4](https://img.shields.io/badge/node-%3E%3D20.4-blue?logo=node.js&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-compat/package.json)
[![Deno >=1.43](https://img.shields.io/badge/deno-%3E%3D1.43-blue?logo=deno&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-compat/package.json)
[![Bun >=1.0.23](https://img.shields.io/badge/bun-%3E%3D1.0.23-blue?logo=bun&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-compat/package.json)
[![module ESM + CJS](https://img.shields.io/badge/module-ESM%20%2B%20CJS-blue?logo=javascript&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-compat/package.json)
[![CodeQL](https://img.shields.io/badge/CodeQL-enabled-blue?logo=github&cacheSeconds=43200)](https://github.com/solidora/time-ts)
[![check](https://github.com/solidora/time-ts/actions/workflows/check.yml/badge.svg)](https://github.com/solidora/time-ts/actions/workflows/check.yml)
[![codecov](https://codecov.io/gh/solidora/time-ts/graph/badge.svg)](https://codecov.io/gh/solidora/time-ts)
[![socket](https://badge.socket.dev/npm/package/@solidora/time-addon-compat/latest)](https://socket.dev/npm/package/@solidora/time-addon-compat)
[![npm downloads](https://img.shields.io/npm/dm/@solidora/time-addon-compat?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-compat)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?cacheSeconds=43200](https://www.npmjs.com/package/@solidora/time-addon-compat?activeTab=dependencies)
[![unpacked-size](https://img.shields.io/npm/unpacked-size/@solidora/time-addon-compat?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-addon-compat)
[![minified size](https://img.shields.io/bundlejs/size/@solidora/time-addon-compat?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-addon-compat)
[![openssf best practices](https://www.bestpractices.dev/projects/13697/badge)](https://www.bestpractices.dev/en/projects/13697)
[![license](https://img.shields.io/npm/l/@solidora/time-addon-compat?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

# [@solidora/time ~ Compatibility Addon](https://github.com/solidora/time-ts)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/time-ts/logo-with-line-dark.svg">
    <img alt="@solidora/time" src="https://solidora.github.io/time-ts/logo-with-line-light.svg" width="172">
  </picture>
</p>

## Description

This is the compatibility addon for [`@solidora/time`](https://www.npmjs.com/package/@solidora/time).  
Extends the library with a `.compat` facade that exposes low-level-like methods signatures - the native-style timer calls, and the `performance` members under `.compat.performance`. Each global keeps its name, so migrating a call is a pure prefix.
This is usefull if you want to migrate your codebase to TimeProvider while keeping your native low-level methods signatures.

Just like the adapter packages, this addon is tree-shakable.  
It is split into a default (system/real-time) entry point and a deterministic one, so each import pulls in only the code it needs:

- `@solidora/time-addon-compat` - for a **system** (real time) time provider
  created via `@solidora/time`. Timers run on real native timers.
- `@solidora/time-addon-compat/deterministic` - for a **deterministic**
  time provider (fixed/manual/sequential) created via
  `@solidora/time/deterministic`. Timers run against that runtime's own simulated clock.

## Usage

```ts
import { createTimeProvider } from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-native/deterministic";
import { addon } from "@solidora/time-addon-compat";
import { addon as deterministicAddon } from "@solidora/time-addon-compat/deterministic";

// System: runs on real native timers, in the runtime's local timezone.
const timeProvider = createTimeProvider.for(adapter).use(addon).create();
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

// Deterministic: runs against the runtime's own simulated clock.
const manual = createDeterministicTimeProvider
  .for(deterministicAdapter)
  .use(deterministicAddon)
  .asManual()
  .withInitialTime("2024-01-01T00:00:00.000Z")
  .create();
const handle = manual.compat.setTimeout(() => {
  console.info("Native setTimeout call style");
}, 500);
// ...
manual.compat.clearTimeout(handle);
//same calls for setInterval/clearInterval...
```

## Members other addons add

Composing `@solidora/time-addon-animation-frame` or `@solidora/time-addon-idle` **after** this addon adds their native-shaped aliases to the same `.compat` facade: `requestAnimationFrame`/`cancelAnimationFrame` and `requestIdleCallback`/`cancelIdleCallback`. Each `cancel*` takes the handle its `request*` returned. Compose this addon first - the facade has to exist by the time they are applied, and composed the other way round the aliases are simply absent.

## Minimum requirements

- TypeScript: 5.2 or later, with `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`
- JavaScript: ES2022, as ESM or CommonJS
- Node.js: `>=20.4.0`, Deno: `>=1.43`, or Bun: `>=1.0.23`

## License

MIT
