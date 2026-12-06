# Adapters (Adapters) — Overview

An adapter adapts one date library to the `ITimeProvider` pipeline. Install
`@time-provider/core` plus exactly one adapter — the one matching the date
type your codebase already uses.

| Adapter                                                | Date type                | Local timezone support          | Peer dependency                    | npm                                                                         |
| ------------------------------------------------------ | ------------------------ | ------------------------------- | ---------------------------------- | --------------------------------------------------------------------------- |
| [`adapter-native`](/adapters/native)                   | `Date`                   | UTC-only                        | none (built into JS)               | [npm](https://www.npmjs.com/package/@time-provider/adapter-native)          |
| [`adapter-dayjs`](/adapters/dayjs)                     | `dayjs.Dayjs`            | ✓ (via `dayjs/plugin/timezone`) | `dayjs`                            | [npm](https://www.npmjs.com/package/@time-provider/adapter-dayjs)           |
| [`adapter-luxon`](/adapters/luxon)                     | `DateTime` (Luxon)       | ✓                               | `luxon`                            | [npm](https://www.npmjs.com/package/@time-provider/adapter-luxon)           |
| [`adapter-moment`](/adapters/moment)                   | `moment.Moment`          | UTC-only                        | `moment`                           | [npm](https://www.npmjs.com/package/@time-provider/adapter-moment)          |
| [`adapter-moment-timezone`](/adapters/moment-timezone) | `moment.Moment`          | ✓ (via `moment-timezone`)       | `moment`, `moment-timezone`        | [npm](https://www.npmjs.com/package/@time-provider/adapter-moment-timezone) |
| [`adapter-temporal`](/adapters/temporal)               | `Temporal.ZonedDateTime` | ✓                               | none (assumes a global `Temporal`) | [npm](https://www.npmjs.com/package/@time-provider/adapter-temporal)        |

Every adapter exports a ready-to-use singleton named `adapter` — from two
entry points, mirroring `@time-provider/core`'s own split (see
[Mental Model](/guide/mental-model)):

```ts
// production
import { createTimeProvider } from "@time-provider/core";
import { adapter } from "@time-provider/adapter-dayjs";

const timeProvider = createTimeProvider.for(adapter).create();
```

```ts
// tests
import { createTimeProvider } from "@time-provider/core/deterministic";
import { adapter } from "@time-provider/adapter-dayjs/deterministic";

const timeProvider = createTimeProvider.for(adapter).asFixed().withFixedTime(0).create();
```

`createTimeProvider.for(adapter)` returns a different (but structurally
similar) builder depending on whether the adapter `supportsLocalTime` —
that's what determines whether `.withTimezone(...)` and `clock.localNow()`
exist on the result. See [Timezones & Local Time](/guide/timezones).

Compare all six side-by-side — same expression, different date type — in
the [Playground](/playground).

Want to adapt a date library that isn't listed here? See
[Writing a Custom Adapter](/adapters/custom).
