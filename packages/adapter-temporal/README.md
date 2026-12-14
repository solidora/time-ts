[![npm](https://img.shields.io/npm/v/@solidora%2Ftime-adapter-temporal.svg?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-temporal)
[![jsr](https://img.shields.io/jsr/v/@solidora/time-adapter-temporal?cacheSeconds=43200)](https://jsr.io/@solidora/time-adapter-temporal)
[![jsr score](https://jsr.io/badges/@solidora/time-adapter-temporal/score)](https://jsr.io/@solidora/time-adapter-temporal/score)
[![types](https://img.shields.io/npm/types/@solidora/time-adapter-temporal?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-temporal?activeTab=code)
[![Node.js >=20.4](https://img.shields.io/badge/node-%3E%3D20.4-blue?logo=node.js&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-temporal/package.json)
[![Deno >=1.43](https://img.shields.io/badge/deno-%3E%3D1.43-blue?logo=deno&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-temporal/package.json)
[![Bun >=1.0.23](https://img.shields.io/badge/bun-%3E%3D1.0.23-blue?logo=bun&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-temporal/package.json)
[![module ESM + CJS](https://img.shields.io/badge/module-ESM%20%2B%20CJS-blue?logo=javascript&logoColor=white&cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/packages/adapter-temporal/package.json)
[![CodeQL](https://img.shields.io/badge/CodeQL-enabled-blue?logo=github&cacheSeconds=43200)](https://github.com/solidora/time-ts)
[![check](https://github.com/solidora/time-ts/actions/workflows/check.yml/badge.svg)](https://github.com/solidora/time-ts/actions/workflows/check.yml)
[![codecov](https://codecov.io/gh/solidora/time-ts/graph/badge.svg)](https://codecov.io/gh/solidora/time-ts)
[![socket](https://badge.socket.dev/npm/package/@solidora/time-adapter-temporal/latest)](https://socket.dev/npm/package/@solidora/time-adapter-temporal)
[![npm downloads](https://img.shields.io/npm/dm/@solidora/time-adapter-temporal?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-temporal)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?cacheSeconds=43200)](https://www.npmjs.com/package/@solidora/time-adapter-temporal?activeTab=dependencies)
[![unpacked-size](https://img.shields.io/npm/unpacked-size/@solidora/time-adapter-temporal?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-adapter-temporal)
[![minified size](https://img.shields.io/bundlejs/size/@solidora/time-adapter-temporal?cacheSeconds=43200)](https://bundlejs.com/?q=%40solidora%2Ftime-adapter-temporal)
[![openssf best practices](https://www.bestpractices.dev/projects/13697/badge)](https://www.bestpractices.dev/en/projects/13697)
[![license](https://img.shields.io/npm/l/@solidora/time-adapter-temporal?cacheSeconds=43200)](https://github.com/solidora/time-ts/blob/main/LICENSE)

# [@solidora/time ~ Temporal adapter](https://github.com/solidora/time-ts)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://solidora.github.io/time-ts/logo-with-line-dark.svg">
    <img alt="@solidora/time" src="https://solidora.github.io/time-ts/logo-with-line-light.svg" width="172">
  </picture>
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

## Minimum requirements

- TypeScript: 6.0 or later with `esnext.temporal` in `lib`, or 5.2 with your own global `Temporal` types; either way with `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`
- JavaScript: ES2022, as ESM or CommonJS
- Node.js: `>=20.4.0`, Deno: `>=1.43`, or Bun: `>=1.0.23`
