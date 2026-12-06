# Day.js

[`@time-provider/adapter-dayjs`](https://www.npmjs.com/package/@time-provider/adapter-dayjs)

```bash
npm install @time-provider/core @time-provider/adapter-dayjs
```

```ts
// production
import { createTimeProvider } from "@time-provider/core";
import { adapter } from "@time-provider/adapter-dayjs";

const timeProvider = createTimeProvider.for(adapter).withTimezone("America/New_York").create();

timeProvider.clock.utcNow(); // dayjs.Dayjs, in UTC
timeProvider.clock.localNow(); // dayjs.Dayjs, in America/New_York
```

```ts
// tests — same date type, from the /deterministic subpath
import { createTimeProvider } from "@time-provider/core/deterministic";
import { adapter } from "@time-provider/adapter-dayjs/deterministic";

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
