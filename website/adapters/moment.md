# Moment.js

[`@time-provider/adapter-moment`](https://www.npmjs.com/package/@time-provider/adapter-moment)

```bash
npm install @time-provider/core @time-provider/adapter-moment
```

```ts
// production
import { createTimeProvider } from "@time-provider/core";
import { adapter } from "@time-provider/adapter-moment";

const timeProvider = createTimeProvider.for(adapter).create();
timeProvider.clock.utcNow(); // moment.Moment, in UTC
```

```ts
// tests — same date type, from the /deterministic subpath
import { createTimeProvider } from "@time-provider/core/deterministic";
import { adapter } from "@time-provider/adapter-moment/deterministic";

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
