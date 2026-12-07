# Luxon

[`@solidora/time-adapter-luxon`](https://www.npmjs.com/package/@solidora/time-adapter-luxon)

```bash
npm install @solidora/time @solidora/time-adapter-luxon
```

```ts
// production
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-luxon";

const timeProvider = createTimeProvider.for(adapter).withTimezone("Asia/Tokyo").create();

timeProvider.clock.utcNow(); // Luxon DateTime, in UTC
timeProvider.clock.localNow(); // Luxon DateTime, in Asia/Tokyo
```

```ts
// tests — same date type, from the /deterministic subpath
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-luxon/deterministic";

const timeProvider = createTimeProvider.for(adapter).asFixed().withFixedTime(0).create();
```

- **Date type:** Luxon's `DateTime`.
- **Peer dependency:** `luxon`.
- **Timezone support:** full — `ISystemAdapter`/`ITimeProvider` (or
  `IDeterministicAdapter` on the `/deterministic` side), real IANA zones
  natively supported by Luxon.

Pick this if your codebase already uses Luxon for its immutable,
timezone-first API.
