# Moment.js

[`@solidora/time-adapter-moment`](https://www.npmjs.com/package/@solidora/time-adapter-moment)

```bash
npm install @solidora/time @solidora/time-adapter-moment
```

```ts
// production
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-moment";

const timeProvider = createTimeProvider.for(adapter).create();
timeProvider.clock.utcNow(); // moment.Moment, in UTC
```

```ts
// tests — same date type, from the /deterministic subpath
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-moment/deterministic";

const timeProvider = createTimeProvider.for(adapter).asFixed().withFixedTime(0).create();
```

- **Date type:** `moment.Moment`.
- **Peer dependency:** `moment`.
- **Timezone support:** UTC-only. `IUtcOnlySystemAdapter`/`IUtcOnlyTimeProvider`
  (or `IUtcOnlyDeterministicAdapter` on the `/deterministic` side) — plain
  Moment.js has no IANA timezone database bundled, so `clock` has no
  `localNow()`/`withTimezone()`/`hostTimezone()`.

Need real local time with Moment's API? Use
[Moment.js + moment-timezone](/adapters/moment-timezone) instead — same date
type, full timezone support.
