# Native Date

[`@time-provider/adapter-native`](https://www.npmjs.com/package/@time-provider/adapter-native)

```bash
npm install @time-provider/core @time-provider/adapter-native
```

```ts
// production
import { createTimeProvider } from "@time-provider/core";
import { adapter } from "@time-provider/adapter-native";

const timeProvider = createTimeProvider.for(adapter).create();
timeProvider.clock.utcNow(); // Date
```

```ts
// tests — same date type, from the /deterministic subpath
import { createTimeProvider } from "@time-provider/core/deterministic";
import { adapter } from "@time-provider/adapter-native/deterministic";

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
