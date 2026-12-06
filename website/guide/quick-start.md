# Quick Start

## Production

```ts
import { createTimeProvider } from "@time-provider/core";
import { adapter } from "@time-provider/adapter-native";

const timeProvider = createTimeProvider.for(adapter).create();

class UserService {
  constructor(private readonly timeProvider: ITimeProvider<Date>) {}

  createUser() {
    return { createdAt: this.timeProvider.clock.utcNow() };
  }
}
```

`createTimeProvider.for(adapter).create()` builds a **system** clock — real
time, real timers, exactly like calling `new Date()` and timers
directly, just wrapped behind the `ITimeProvider` interface.

## Tests

Deterministic strategies live behind a separate entry point,
`@time-provider/core/deterministic`, and require the adapter's own
`/deterministic` subpath — see [Mental Model](/guide/mental-model).

```ts
import { createTimeProvider } from "@time-provider/core/deterministic";
import { adapter } from "@time-provider/adapter-native/deterministic";

const timeProvider = createTimeProvider
  .for(adapter)
  .asManual()
  .withInitialTime("2026-01-01T00:00:00.000Z")
  .create();

let retries = 0;
timeProvider.scheduler.timers.every({ seconds: 1 }, () => retries++);
timeProvider.clock.moveBy({ seconds: 3 });

expect(retries).toBe(3);
```

Deterministic clocks run synchronously: a due timer callback fires in-line, as a direct side effect of the call
that made it due (`moveBy()` on manual clocks — or `localNow()` and `utcNow()` on sequential
clocks) — not on a real event-loop tick.

Use `timestampNow()` instead when
you only need a value to compute with; it never triggers this.

No `await`,no fake-timer install/restore boilerplate.

## Try it live

The [Playground](/playground) lets you pick an adapter, and perform all the operation the library exposes.
