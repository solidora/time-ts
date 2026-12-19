# @solidora/time-adapter-luxon

[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-adapter-luxon.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-luxon)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-adapter-luxon?cacheSeconds=43200)](https://jsr.io/@solidora/time-adapter-luxon)
[![license](https://img.shields.io/npm/l/@solidora/time-adapter-luxon?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

<p align="center">
  <a href="https://solidora.github.io">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/solidora-mark-dark.svg">
      <img alt="Solidora" src="https://solidora.github.io/solidora-mark-light.svg" height="128">
    </picture>
  </a>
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

## Compatibility

[See compatibility](https://solidora.github.io/typescript/#compatibility)
