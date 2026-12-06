[![npm](https://img.shields.io/npm/v/@time-provider%2Fadapter-moment.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@time-provider/adapter-moment)
[![jsr](https://img.shields.io/jsr/v/@time-provider/adapter-moment?cacheSeconds=43200)](https://jsr.io/@time-provider/adapter-moment)
[![jsr score](https://jsr.io/badges/@time-provider/adapter-moment/score)](https://jsr.io/@time-provider/adapter-moment/score)
[![types](https://img.shields.io/npm/types/@time-provider/adapter-moment?cacheSeconds=43200)](https://www.npmjs.com/package/@time-provider/adapter-moment?activeTab=code)
[![Node.js ^18.18 || >=20.4](https://img.shields.io/badge/node-%5E18.18%20%7C%7C%20%3E%3D20.4-blue?logo=node.js&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/package.json)
[![Deno ~1.39.1 || >=1.43](https://img.shields.io/badge/deno-~1.39.1%20%7C%7C%20%3E%3D1.43-blue?logo=deno&logoColor=white&cacheSeconds=43200)](https://jsr.io/@time-provider/adapter-moment)
[![module ESM + CJS](https://img.shields.io/badge/module-ESM%20%2B%20CJS-blue?logo=javascript&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-moment/package.json)
[![CodeQL](https://img.shields.io/badge/CodeQL-enabled-blue?logo=github&cacheSeconds=43200)](https://github.com/solidora/time-ts)
[![check](https://github.com/solidora/time-ts/actions/workflows/check.yml/badge.svg)](https://github.com/solidora/time-ts/actions/workflows/check.yml)
[![codecov](https://codecov.io/gh/solidora/time-ts/graph/badge.svg)](https://codecov.io/gh/solidora/time-ts)
[![socket](https://badge.socket.dev/npm/package/@time-provider/adapter-moment/latest)](https://socket.dev/npm/package/@time-provider/adapter-moment)
[![npm downloads](https://img.shields.io/npm/dm/@time-provider/adapter-moment?cacheSeconds=43200)](https://www.npmjs.com/package/@time-provider/adapter-moment)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?cacheSeconds=43200)](https://www.npmjs.com/package/@time-provider/adapter-moment?activeTab=dependencies)
[![unpacked-size](https://img.shields.io/npm/unpacked-size/@time-provider/adapter-moment?cacheSeconds=43200)](https://bundlejs.com/?q=%40time-provider%2Fadapter-moment)
[![minified size](https://img.shields.io/bundlejs/size/@time-provider/adapter-moment?cacheSeconds=43200)](https://bundlejs.com/?q=%40time-provider%2Fadapter-moment)
[![openssf best practices](https://www.bestpractices.dev/projects/13697/badge)](https://www.bestpractices.dev/en/projects/13697)
[![license](https://img.shields.io/npm/l/@time-provider/adapter-moment?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

# [Time-Provider ~ Moment.js adapter](https://github.com/solidora/time-ts)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/time-ts/logo-with-line-dark.svg">
    <img alt="Time-Provider" src="https://solidora.github.io/time-ts/logo-with-line-light.svg" width="172">
  </picture>
</p>

## Description

This is the [Moment.js](https://momentjs.com/) adapter for [Time-Provider](https://www.npmjs.com/package/@time-provider/core).

## Usage

```ts
import { createTimeProvider } from "@time-provider/core";
import { createTimeProvider as createDeterministicTimeProvider } from "@time-provider/core/deterministic";
import { adapter } from "@time-provider/adapter-moment";
import { adapter as deterministicAdapter } from "@time-provider/adapter-moment/deterministic";

// System: real clock and timers. This adapter is UTC-only.
const timeProvider = createTimeProvider.for(adapter).create();
timeProvider.clock.utcNow(); // a Moment.js Moment

// Deterministic: a simulated clock that only moves when you move it.
using manual = createDeterministicTimeProvider
  .for(deterministicAdapter)
  .asManual()
  .withInitialTime("2026-01-01T00:00:00.000Z")
  .create();
manual.clock.moveBy({ hours: 1 });
manual.clock.utcNow(); // 2026-01-01T01:00:00.000Z
```

## Notes

When used **without** the [Moment-Timezone](https://momentjs.com/timezone/) extension, [Moment.js](https://momentjs.com/) does not provide support for IANA time zones or daylight saving time (DST)-aware time zone conversions.

As a result, [Time-Provider](https://www.npmjs.com/package/@time-provider/core) intentionally does not expose time zone or local-time APIs for `Moment`.  
**This adapter provides a UTC-only facade.**

If you need true local time or first-class time zone support, consider extending [Moment.js](https://momentjs.com/) with [Moment-Timezone](https://momentjs.com/timezone/) and using the [Time-Provider Moment-Timezone adapter](https://www.npmjs.com/package/@time-provider/adapter-moment-timezone).

## Changelog

See [CHANGELOG.md](https://github.com/solidora/time-ts/blob/main/packages/adapter-moment/CHANGELOG.md)

## Minimum requirements

- TypeScript: 5.2 or later, with `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`
- JavaScript: ES2022, as ESM or CommonJS
- Node.js: `^18.18.0 || >=20.4.0`, or Deno: `~1.39.1 || >=1.43`
