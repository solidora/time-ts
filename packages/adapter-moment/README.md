# @solidora/time-adapter-moment

[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-adapter-moment.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-moment)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-adapter-moment?cacheSeconds=43200)](https://jsr.io/@solidora/time-adapter-moment)
[![license](https://img.shields.io/npm/l/@solidora/time-adapter-moment?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

<p align="center">
  <a href="https://solidora.github.io">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/solidora-mark-dark.svg">
      <img alt="Solidora" src="https://solidora.github.io/solidora-mark-light.svg" height="128">
    </picture>
  </a>
</p>

## Description

This is the [Moment.js](https://momentjs.com/) adapter for [`@solidora/time`](https://www.npmjs.com/package/@solidora/time).

## Usage

```ts
import { createTimeProvider } from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-moment";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-moment/deterministic";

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

As a result, [`@solidora/time`](https://www.npmjs.com/package/@solidora/time) intentionally does not expose time zone or local-time APIs for `Moment`.  
**This adapter provides a UTC-only facade.**

If you need true local time or first-class time zone support, consider extending [Moment.js](https://momentjs.com/) with [Moment-Timezone](https://momentjs.com/timezone/) and using the [`@solidora/time` Moment-Timezone adapter](https://www.npmjs.com/package/@solidora/time-adapter-moment-timezone).

## Changelog

See [CHANGELOG.md](https://github.com/solidora/time-ts/blob/main/packages/adapter-moment/CHANGELOG.md)

## Compatibility

[See compatibility](https://solidora.github.io/typescript/#compatibility)
