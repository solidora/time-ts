[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-adapter-luxon.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-luxon)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-adapter-luxon?cacheSeconds=43200)](https://jsr.io/@solidora/time-adapter-luxon)
[![jsr score](https://jsr.io/badges/@solidora/time-adapter-luxon/score)](https://jsr.io/@solidora/time-adapter-luxon/score)
[![types](https://img.shields.io/npm/types/@solidora/time-adapter-luxon?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-luxon?activeTab=code)
[![Node.js >=20.4](https://img.shields.io/badge/node-%3E%3D20.4-blue?logo=node.js&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-luxon/package.json)
[![Deno >=1.43](https://img.shields.io/badge/deno-%3E%3D1.43-blue?logo=deno&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-luxon/package.json)
[![Bun >=1.0.23](https://img.shields.io/badge/bun-%3E%3D1.0.23-blue?logo=bun&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-luxon/package.json)
[![module ESM + CJS](https://img.shields.io/badge/module-ESM%20%2B%20CJS-blue?logo=javascript&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-luxon/package.json)
[![CodeQL](https://img.shields.io/badge/CodeQL-enabled-blue?logo=github&cacheSeconds=43200)](https://github.com/solidora/time-ts)
[![check](https://github.com/solidora/time-ts/actions/workflows/check.yml/badge.svg)](https://github.com/solidora/time-ts/actions/workflows/check.yml)
[![codecov](https://codecov.io/gh/solidora/time-ts/graph/badge.svg)](https://codecov.io/gh/solidora/time-ts)
[![socket](https://badge.socket.dev/npm/package/@solidora/time-adapter-luxon/latest)](https://socket.dev/npm/package/@solidora/time-adapter-luxon)
[![npm downloads](https://img.shields.io/npm/dm/@solidora/time-adapter-luxon?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-luxon)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-luxon?activeTab=dependencies)
[![unpacked-size](https://img.shields.io/npm/unpacked-size/@solidora/time-adapter-luxon?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-adapter-luxon)
[![minified size](https://img.shields.io/bundlejs/size/@solidora/time-adapter-luxon?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-adapter-luxon)
[![openssf best practices](https://www.bestpractices.dev/projects/13697/badge)](https://www.bestpractices.dev/en/projects/13697)
[![license](https://img.shields.io/npm/l/@solidora/time-adapter-luxon?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

# [@solidora/time ~ Luxon adapter](https://github.com/solidora/time-ts)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/time-ts/logo-with-line-dark.svg">
    <img alt="@solidora/time" src="https://solidora.github.io/time-ts/logo-with-line-light.svg" width="172">
  </picture>
</p>

## Description

This is the [Luxon](https://moment.github.io/luxon/) adapter for [`@solidora/time`](https://www.npmjs.com/package/@solidora/time).

## Usage

```ts
import { createTimeProvider } from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-luxon";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-luxon/deterministic";

// System: real clock and timers, in the given timezone.
const timeProvider = createTimeProvider.for(adapter).withTimezone("Europe/Paris").create();
timeProvider.clock.localNow(); // a Luxon DateTime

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

See [CHANGELOG.md](https://github.com/solidora/time-ts/blob/main/packages/adapter-luxon/CHANGELOG.md)

## Minimum requirements

- TypeScript: 5.2 or later, with `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`
- JavaScript: ES2022, as ESM or CommonJS
- Node.js: `>=20.4.0`, Deno: `>=1.43`, or Bun: `>=1.0.23`
