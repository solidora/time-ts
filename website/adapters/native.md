# Native Date

[`@solidora/time-adapter-native`](https://www.npmjs.com/package/@solidora/time-adapter-native)

```bash
npm install @solidora/time @solidora/time-adapter-native
```

```ts
// production
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-native";

const timeProvider = createTimeProvider.for(adapter).create();
timeProvider.clock.utcNow(); // Date
```

```ts
// tests — same date type, from the /deterministic subpath
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native/deterministic";

const timeProvider = createTimeProvider.for(adapter).asFixed().withFixedTime(0).create();
```

- **Date type:** the built-in `Date`.
- **Peer dependency:** none — works with plain JavaScript, no extra install.
- **Timezone support:** UTC-only. `IUtcOnlySystemAdapter`/`IUtcOnlyTimeProvider`
  (or `IUtcOnlyDeterministicAdapter` on the `/deterministic` side) — `clock`
  has no `localNow()`, `withTimezone()`, or `hostTimezone()`, because native
  `Date` has no IANA-timezone-aware representation.

The best default when your codebase has no other date library dependency
and doesn't need real local-time rendering.
