[![npm](https://img.shields.io/npm/v/@time-provider%2Fadapter-luxon.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@time-provider/adapter-luxon)
[![jsr](https://img.shields.io/jsr/v/@time-provider/adapter-luxon?cacheSeconds=43200)](https://jsr.io/@time-provider/adapter-luxon)
[![jsr score](https://jsr.io/badges/@time-provider/adapter-luxon/score)](https://jsr.io/@time-provider/adapter-luxon/score)
[![types](https://img.shields.io/npm/types/@time-provider/adapter-luxon?cacheSeconds=43200)](https://www.npmjs.com/package/@time-provider/adapter-luxon?activeTab=code)
[![Node.js ^18.18 || >=20.4](https://img.shields.io/badge/node-%5E18.18%20%7C%7C%20%3E%3D20.4-blue?logo=node.js&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/package.json)
[![Deno ~1.39.1 || >=1.43](https://img.shields.io/badge/deno-~1.39.1%20%7C%7C%20%3E%3D1.43-blue?logo=deno&logoColor=white&cacheSeconds=43200)](https://jsr.io/@time-provider/adapter-luxon)
[![module ESM + CJS](https://img.shields.io/badge/module-ESM%20%2B%20CJS-blue?logo=javascript&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-luxon/package.json)
[![CodeQL](https://img.shields.io/badge/CodeQL-enabled-blue?logo=github&cacheSeconds=43200)](https://github.com/solidora/time-ts)
[![check](https://github.com/solidora/time-ts/actions/workflows/check.yml/badge.svg)](https://github.com/solidora/time-ts/actions/workflows/check.yml)
[![codecov](https://codecov.io/gh/solidora/time-ts/graph/badge.svg)](https://codecov.io/gh/solidora/time-ts)
[![socket](https://badge.socket.dev/npm/package/@time-provider/adapter-luxon/latest)](https://socket.dev/npm/package/@time-provider/adapter-luxon)
[![npm downloads](https://img.shields.io/npm/dm/@time-provider/adapter-luxon?cacheSeconds=43200)](https://www.npmjs.com/package/@time-provider/adapter-luxon)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?cacheSeconds=43200)](https://www.npmjs.com/package/@time-provider/adapter-luxon?activeTab=dependencies)
[![unpacked-size](https://img.shields.io/npm/unpacked-size/@time-provider/adapter-luxon?cacheSeconds=43200)](https://bundlejs.com/?q=%40time-provider%2Fadapter-luxon)
[![minified size](https://img.shields.io/bundlejs/size/@time-provider/adapter-luxon?cacheSeconds=43200)](https://bundlejs.com/?q=%40time-provider%2Fadapter-luxon)
[![openssf best practices](https://www.bestpractices.dev/projects/13697/badge)](https://www.bestpractices.dev/en/projects/13697)
[![license](https://img.shields.io/npm/l/@time-provider/adapter-luxon?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

# [Time-Provider ~ Luxon adapter](https://github.com/solidora/time-ts)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/time-ts/logo-with-line-dark.svg">
    <img alt="Time-Provider" src="https://solidora.github.io/time-ts/logo-with-line-light.svg" width="172">
  </picture>
</p>

## Description

This is the [Luxon](https://moment.github.io/luxon/) adapter for [Time-Provider](https://www.npmjs.com/package/@time-provider/core).

## Usage

```ts
import { createTimeProvider } from "@time-provider/core";
import { createTimeProvider as createDeterministicTimeProvider } from "@time-provider/core/deterministic";
import { adapter } from "@time-provider/adapter-luxon";
import { adapter as deterministicAdapter } from "@time-provider/adapter-luxon/deterministic";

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
- Node.js: `^18.18.0 || >=20.4.0`, or Deno: `~1.39.1 || >=1.43`
