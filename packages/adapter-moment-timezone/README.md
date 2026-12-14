[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-adapter-moment-timezone.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-moment-timezone)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-adapter-moment-timezone?cacheSeconds=43200)](https://jsr.io/@solidora/time-adapter-moment-timezone)
[![jsr score](https://jsr.io/badges/@solidora/time-adapter-moment-timezone/score)](https://jsr.io/@solidora/time-adapter-moment-timezone/score)
[![types](https://img.shields.io/npm/types/@solidora/time-adapter-moment-timezone?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-moment-timezone?activeTab=code)
[![Node.js >=20.4](https://img.shields.io/badge/node-%3E%3D20.4-blue?logo=node.js&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-moment-timezone/package.json)
[![Deno >=1.43](https://img.shields.io/badge/deno-%3E%3D1.43-blue?logo=deno&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-moment-timezone/package.json)
[![Bun >=1.0.23](https://img.shields.io/badge/bun-%3E%3D1.0.23-blue?logo=bun&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-moment-timezone/package.json)
[![module ESM + CJS](https://img.shields.io/badge/module-ESM%20%2B%20CJS-blue?logo=javascript&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-moment-timezone/package.json)
[![CodeQL](https://img.shields.io/badge/CodeQL-enabled-blue?logo=github&cacheSeconds=43200)](https://github.com/solidora/time-ts)
[![check](https://github.com/solidora/time-ts/actions/workflows/check.yml/badge.svg)](https://github.com/solidora/time-ts/actions/workflows/check.yml)
[![codecov](https://codecov.io/gh/solidora/time-ts/graph/badge.svg)](https://codecov.io/gh/solidora/time-ts)
[![socket](https://badge.socket.dev/npm/package/@solidora/time-adapter-moment-timezone/latest)](https://socket.dev/npm/package/@solidora/time-adapter-moment-timezone)
[![npm downloads](https://img.shields.io/npm/dm/@solidora/time-adapter-moment-timezone?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-moment-timezone)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-moment-timezone?activeTab=dependencies)
[![unpacked-size](https://img.shields.io/npm/unpacked-size/@solidora/time-adapter-moment-timezone?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-adapter-moment-timezone)
[![minified size](https://img.shields.io/bundlejs/size/@solidora/time-adapter-moment-timezone?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-adapter-moment-timezone)
[![openssf best practices](https://www.bestpractices.dev/projects/13697/badge)](https://www.bestpractices.dev/en/projects/13697)
[![license](https://img.shields.io/npm/l/@solidora/time-adapter-moment-timezone?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

# [@solidora/time ~ Moment.js (moment-timezone) adapter](https://github.com/solidora/time-ts)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/time-ts/logo-with-line-dark.svg">
    <img alt="@solidora/time" src="https://solidora.github.io/time-ts/logo-with-line-light.svg" width="172">
  </picture>
</p>

## Description

This is the [Moment.js](https://momentjs.com/) + [Moment-Timezone](https://momentjs.com/timezone/) adapter for [`@solidora/time`](https://www.npmjs.com/package/@solidora/time).

## Usage

```ts
import { createTimeProvider } from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-moment-timezone";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-moment-timezone/deterministic";

// System: real clock and timers, in the given timezone.
const timeProvider = createTimeProvider.for(adapter).withTimezone("Europe/Paris").create();
timeProvider.clock.localNow(); // a Moment.js Moment

// Deterministic: a simulated clock that only moves when you move it.
using manual = createDeterministicTimeProvider
  .for(deterministicAdapter)
  .asManual()
  .withInitialTime("2026-01-01T00:00:00.000Z")
  .create();
manual.clock.moveBy({ hours: 1 });
manual.clock.utcNow(); // 2026-01-01T01:00:00.000Z
```

## Changelog

See [CHANGELOG.md](https://github.com/solidora/time-ts/blob/main/packages/adapter-moment-timezone/CHANGELOG.md)

## Minimum requirements

- TypeScript: 5.2 or later, with `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`
- JavaScript: ES2022, as ESM or CommonJS
- Node.js: `>=20.4.0`, Deno: `>=1.43`, or Bun: `>=1.0.23`
