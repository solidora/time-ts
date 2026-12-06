# Moment.js + moment-timezone

[`@time-provider/adapter-moment-timezone`](https://www.npmjs.com/package/@time-provider/adapter-moment-timezone)

```bash
npm install @time-provider/core @time-provider/adapter-moment-timezone
```

```ts
// production
import { createTimeProvider } from "@time-provider/core";
import { adapter } from "@time-provider/adapter-moment-timezone";

const timeProvider = createTimeProvider.for(adapter).withTimezone("Europe/Paris").create();

timeProvider.clock.utcNow(); // moment.Moment, in UTC
timeProvider.clock.localNow(); // moment.Moment, in Europe/Paris
```

```ts
// tests — same date type, from the /deterministic subpath
import { createTimeProvider } from "@time-provider/core/deterministic";
import { adapter } from "@time-provider/adapter-moment-timezone/deterministic";

const timeProvider = createTimeProvider.for(adapter).asFixed().withFixedTime(0).create();
```

- **Date type:** `moment.Moment` (same as plain Moment.js).
- **Peer dependencies:** `moment` and `moment-timezone`.
- **Timezone support:** full — `ISystemAdapter`/`ITimeProvider` (or
  `IDeterministicAdapter` on the `/deterministic` side), real IANA zones via
  `moment-timezone`'s bundled data.

Pick this over [plain `adapter-moment`](/adapters/moment) whenever you need
`.withTimezone(...)`/`clock.localNow()` and can afford
`moment-timezone`'s extra bundle size.

## Which timezone database wins

`moment-timezone` ships its own copy of the IANA database, which you pin and
update on your own schedule. Every other adapter here reads the host engine's
ICU data instead, which updates when the engine does. The two can disagree for
zones whose rules changed recently — Morocco's Ramadan DST shifts, for example,
or the Canadian permanent-DST proposals.

This adapter resolves wall-clock times through `moment-timezone`'s data, so a
`.withTimezone(...)` reading — and any [cron schedule](/addons/cron) built on it
— matches the rest of your `moment-timezone` code rather than the engine. Which
version of the database is in play is therefore the one you installed, exactly
as it is everywhere else you call `moment.tz(...)`.
