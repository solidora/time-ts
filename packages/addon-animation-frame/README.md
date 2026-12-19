# @solidora/time-addon-animation-frame

[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-addon-animation-frame.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-addon-animation-frame)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-addon-animation-frame?cacheSeconds=43200)](https://jsr.io/@solidora/time-addon-animation-frame)
[![license](https://img.shields.io/npm/l/@solidora/time-addon-animation-frame?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

<p align="center">
  <a href="https://solidora.github.io">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/solidora-mark-dark.svg">
      <img alt="Solidora" src="https://solidora.github.io/solidora-mark-light.svg" height="128">
    </picture>
  </a>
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
  time provider (arranged or manual) created via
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

## Compatibility

[See compatibility](https://solidora.github.io/typescript/#compatibility)

## License

MIT
