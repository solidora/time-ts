# @solidora/time-adapter-temporal

[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-adapter-temporal.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-temporal)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-adapter-temporal?cacheSeconds=43200)](https://jsr.io/@solidora/time-adapter-temporal)
[![license](https://img.shields.io/npm/l/@solidora/time-adapter-temporal?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

<p align="center">
  <a href="https://solidora.github.io">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/solidora-mark-dark.svg">
      <img alt="Solidora" src="https://solidora.github.io/solidora-mark-light.svg" height="128">
    </picture>
  </a>
</p>

## Description

This is the [Temporal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal) adapter for [`@solidora/time`](https://www.npmjs.com/package/@solidora/time).

## Notes

This adapter assumes a global `Temporal` namespace is already available.

As of now, [Temporal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal) is a [TC39 proposal](https://tc39.es/proposal-temporal/docs/) expected to eventually become a native JavaScript global. Until every environment you target ships it, load a `Temporal` implementation yourself before using this adapter.

For example, with [`@js-temporal/polyfill`](https://www.npmjs.com/package/@js-temporal/polyfill):

```typescript
import { Temporal } from "@js-temporal/polyfill";
if (!("Temporal" in globalThis)) {
  (globalThis as { Temporal?: unknown }).Temporal = Temporal;
}
```

For the types, add `esnext.temporal` to `lib` in your tsconfig (TypeScript 6+).
On TypeScript 5, declare the global namespace from the polyfill yourself:

```typescript
// temporal.d.ts
import type { Temporal as Polyfill } from "@js-temporal/polyfill";
declare global {
  namespace Temporal {
    type ZonedDateTime = Polyfill.ZonedDateTime;
  }
}
```

## Changelog

See [CHANGELOG.md](https://github.com/solidora/time-ts/blob/main/packages/adapter-temporal/CHANGELOG.md)

## Compatibility

[See compatibility](https://solidora.github.io/typescript/#compatibility)
