[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-addon-animation-frame.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-animation-frame)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-addon-animation-frame?cacheSeconds=43200)](https://jsr.io/@solidora/time-addon-animation-frame)
[![jsr score](https://jsr.io/badges/@solidora/time-addon-animation-frame/score)](https://jsr.io/@solidora/time-addon-animation-frame/score)
[![types](https://img.shields.io/npm/types/@solidora/time-addon-animation-frame?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-animation-frame?activeTab=code)
[![Node.js >=20.4](https://img.shields.io/badge/node-%3E%3D20.4-blue?logo=node.js&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-animation-frame/package.json)
[![Deno >=1.43](https://img.shields.io/badge/deno-%3E%3D1.43-blue?logo=deno&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-animation-frame/package.json)
[![Bun >=1.0.23](https://img.shields.io/badge/bun-%3E%3D1.0.23-blue?logo=bun&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-animation-frame/package.json)
[![module ESM + CJS](https://img.shields.io/badge/module-ESM%20%2B%20CJS-blue?logo=javascript&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/addon-animation-frame/package.json)
[![CodeQL](https://img.shields.io/badge/CodeQL-enabled-blue?logo=github&cacheSeconds=43200)](https://github.com/solidora/time-ts)
[![check](https://github.com/solidora/time-ts/actions/workflows/check.yml/badge.svg)](https://github.com/solidora/time-ts/actions/workflows/check.yml)
[![codecov](https://codecov.io/gh/solidora/time-ts/graph/badge.svg)](https://codecov.io/gh/solidora/time-ts)
[![socket](https://badge.socket.dev/npm/package/@solidora/time-addon-animation-frame/latest)](https://socket.dev/npm/package/@solidora/time-addon-animation-frame)
[![npm downloads](https://img.shields.io/npm/dm/@solidora/time-addon-animation-frame?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-animation-frame)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-animation-frame?activeTab=dependencies)
[![unpacked-size](https://img.shields.io/npm/unpacked-size/@solidora/time-addon-animation-frame?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-addon-animation-frame)
[![minified size](https://img.shields.io/bundlejs/size/@solidora/time-addon-animation-frame?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-addon-animation-frame)
[![openssf best practices](https://www.bestpractices.dev/projects/13697/badge)](https://www.bestpractices.dev/en/projects/13697)
[![license](https://img.shields.io/npm/l/@solidora/time-addon-animation-frame?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

# [@solidora/time ~ Animation Frame API Addon](https://github.com/solidora/time-ts)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/time-ts/logo-with-line-dark.svg">
    <img alt="@solidora/time" src="https://solidora.github.io/time-ts/logo-with-line-light.svg" width="172">
  </picture>
</p>

## Description

This is the [Animation Frame API](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) addon for [`@solidora/time`](https://www.npmjs.com/package/@solidora/time).  
Extends the library by exposing the animation frame API (`scheduleFrame`) through a dedicated (`scheduler.animation`) facade.

Just like the adapter packages, this addon is tree-shakable.  
It is split into a default (system/real-time) entry point and a deterministic one, so each import pulls in only the code it needs:

- `@solidora/time-addon-animation-frame` - for a **system** (real time) time provider
  created via `@solidora/time`. `scheduler.animation` passes through to the real
  `requestAnimationFrame`/`cancelAnimationFrame` or throws a clear error otherwise (e.g. plain Node.js, which has no native equivalent).
- `@solidora/time-addon-animation-frame/deterministic` - for a **deterministic**
  time provider (fixed/manual/sequential) created via
  `@solidora/time/deterministic`. `scheduler.animation` is simulated against that
  runtime's own clock.  
  Registered callbacks fires once this runtime's own
  "now" has moved forward by at least one simulated frame duration.

Like the native `requestAnimationFrame`, each callback receives the frame time, on the `clock.monotonicNow()` timeline.

## Usage

```ts
import { createTimeProvider } from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-native/deterministic";
import { addon } from "@solidora/time-addon-animation-frame";
import { addon as deterministicAddon } from "@solidora/time-addon-animation-frame/deterministic";

// System: real requestAnimationFrame (or a clear error outside a browser)
const timeProvider = createTimeProvider.for(adapter).use(addon).create();
timeProvider.scheduler.animation.scheduleFrame(() => console.log("Frame!"));

// Deterministic: simulated against the runtime's own clock
const manual = createDeterministicTimeProvider
  .for(deterministicAdapter)
  .use(deterministicAddon)
  .asManual()
  .create();
manual.scheduler.animation.scheduleFrame(() => console.log("Frame!"));
manual.clock.moveBy({ milliseconds: 20 });
```

You can configure the simulated frame rate by chaining `.withHostFramesRate(...)` on
the builder right after `.use(...)`:

```ts
const manual = createDeterministicTimeProvider
  .for(deterministicAdapter)
  .use(deterministicAddon)
  .withHostFramesRate(90) //now simulating an animation frame API with 90 FPS
  .asManual()
  .create();
```

## With the compat addon

Compose [`@solidora/time-addon-compat`](https://www.npmjs.com/package/@solidora/time-addon-compat) **before** this addon and its `.compat` facade also gets `requestAnimationFrame`/`cancelAnimationFrame`, delegating to `scheduleFrame` and to the handle's `dispose()`. They are declared as an optional `compat?` on `WithAnimationFrameApi`, since they are only there when both addons are composed.

## Minimum requirements

- TypeScript: 5.2 or later, with `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`
- JavaScript: ES2022, as ESM or CommonJS
- Node.js: `>=20.4.0`, Deno: `>=1.43`, or Bun: `>=1.0.23`

## License

MIT
