# @solidora/time-adapter-native

[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-adapter-native.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-native)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-adapter-native?cacheSeconds=43200)](https://jsr.io/@solidora/time-adapter-native)
[![license](https://img.shields.io/npm/l/@solidora/time-adapter-native?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

<p align="center">
  <a href="https://solidora.github.io">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/solidora-mark-dark.svg">
      <img alt="Solidora" src="https://solidora.github.io/solidora-mark-light.svg" height="128">
    </picture>
  </a>
</p>

## Description

This is the native [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) adapter for [`@solidora/time`](https://www.npmjs.com/package/@solidora/time).

## Usage

```ts
import { createTimeProvider } from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-native/deterministic";

// System: real clock and timers. This adapter is UTC-only.
const timeProvider = createTimeProvider.for(adapter).create();
timeProvider.clock.utcNow(); // a native Date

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

JavaScript's native [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) object lacks a time zone-aware object type that stores and performs arithmetic in a specific time zone.

As a result, [`@solidora/time`](https://www.npmjs.com/package/@solidora/time) intentionally does not expose time zone or local-time APIs for `Date`.  
**This adapter provides a UTC-only facade.**

If you need first-class time zone support, consider using [Temporal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal) together with the [`@solidora/time` Temporal adapter](https://www.npmjs.com/package/@solidora/time-adapter-temporal).

If you need to keep using the native `Date` object, you can extend it by adding time zone support with the [date-fns](https://www.npmjs.com/package/date-fns) and [date-fns-tz](https://www.npmjs.com/package/date-fns-tz), outside the scope of [`@solidora/time`](https://www.npmjs.com/package/@solidora/time).

## Changelog

See [CHANGELOG.md](https://github.com/solidora/time-ts/blob/main/packages/adapter-native/CHANGELOG.md)

## Compatibility

[See compatibility](https://solidora.github.io/typescript/#compatibility)
