# Install

Install the core package plus exactly one adapter — the adapter matching the
date library your codebase already uses:

```bash
npm install @solidora/time @solidora/time-adapter-native
```

Swap `adapter-native` for one of:

- `@solidora/time-adapter-dayjs`
- `@solidora/time-adapter-luxon`
- `@solidora/time-adapter-moment`
- `@solidora/time-adapter-moment-timezone`
- `@solidora/time-adapter-temporal`
- your custom adapter for any other cases

Each adapter depends only on `@solidora/time` and its own date library
(a peer dependency) — see [Adapters](/adapters/) for which one fits your
codebase, and which support real IANA timezones vs. UTC-only.

Want to extend a time provider with extra functionality instead of a new
date library? See [Addons](/addons/) — e.g.
[`@solidora/time-addon-animation-frame`](https://www.npmjs.com/package/@solidora/time-addon-animation-frame).

## Requirements

- Node.js `^18.18.0 || >= 20.4.0` (the releases exposing `Symbol.dispose`,
  which `using` relies on), or any modern browser/bundler target.
- Deno `~1.39.1 || >= 1.43` when installing from
  [JSR](https://jsr.io/@solidora). 1.39.1 is the first release that
  resolves JSR package exports, and `deno check --all` needs 1.43, which is
  where an older Deno bug on branded types was fixed.
- TypeScript is optional. To use the types: 5.2 or later, with
  `esnext.disposable` (or `esnext`) in `lib`, or `@types/node`.
  `@solidora/time-addon-cron` needs 5.4. `@solidora/time-adapter-temporal`
  needs 6.0 with `esnext.temporal` in `lib`, or 5.2 with your own global
  `Temporal` types.
- JavaScript: ES2022, as ESM or CommonJS.

## Package layout

```
@solidora/time                    abstractions, base classes, the builders
@solidora/time-adapter-native           native javascript Date (UTC-only)
@solidora/time-adapter-dayjs            Day.js
@solidora/time-adapter-luxon            Luxon
@solidora/time-adapter-moment           Moment.js (UTC-only)
@solidora/time-adapter-moment-timezone  Moment.js + moment-timezone
@solidora/time-adapter-temporal         Temporal (via @js-temporal/polyfill until native)
@solidora/time-addon-animation-frame   Animation Frame API addon (scheduleFrame)
@solidora/time-addon-cron              Cron scheduling addon (standard 5-field cron expressions)
@solidora/time-addon-eta               ETA estimation addon (progress-based and fixed-duration completion estimates)
@solidora/time-addon-idle              Idle callback addon (request, drained on demand on a deterministic clock)
@solidora/time-addon-compat            Compatibility addon (native-style setTimeout/setInterval/queueMicrotask/performance signatures)
```
