# Day.js

[`@solidora/time-adapter-dayjs`](https://www.npmjs.com/package/@solidora/time-adapter-dayjs)

```bash
npm install @solidora/time @solidora/time-adapter-dayjs
```

```ts
// production
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-dayjs";

const timeProvider = createTimeProvider.for(adapter).withTimezone("America/New_York").create();

timeProvider.clock.utcNow(); // dayjs.Dayjs, in UTC
timeProvider.clock.localNow(); // dayjs.Dayjs, in America/New_York
```

```ts
// tests — same date type, from the /deterministic subpath
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-dayjs/deterministic";

const timeProvider = createTimeProvider.for(adapter).asFixed().withFixedTime(0).create();
```

- **Date type:** `dayjs.Dayjs`.
- **Peer dependency:** `dayjs` (the adapter itself extends it with
  `dayjs/plugin/utc` and `dayjs/plugin/timezone`).
- **Timezone support:** full — `ISystemAdapter`/`ITimeProvider` (or
  `IDeterministicAdapter` on the `/deterministic` side), real IANA zones via
  `.withTimezone(...)`/`clock.localNow()`.

Pick this if your codebase already uses Day.js for its small footprint and
Moment-like API.
