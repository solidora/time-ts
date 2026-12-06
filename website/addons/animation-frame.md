# Animation Frames

[`@solidora/time-addon-animation-frame`](https://www.npmjs.com/package/@solidora/time-addon-animation-frame)
adds a `scheduler.animation` facade exposing `scheduleFrame`, backed by the host's
real display refresh on a system time provider and by simulated frames on a
deterministic one. Like every [addon](/addons/) it composes in with
`.use(addon)` and ships two entry points:

```ts
import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-native";
import { addon } from "@solidora/time-addon-animation-frame";

const timeProvider = createTimeProvider.for(adapter).use(addon).create();

const handle = timeProvider.scheduler.animation.scheduleFrame(() => draw());
handle.dispose();
```

`scheduleFrame` matches the native `requestAnimationFrame` contract: it fires
**once**, not repeatedly, and passes the callback the frame time on the
[`clock.monotonicNow()`](/api/clock) timeline. Call it again from inside the callback to keep
animating. `handle.dispose()` is a no-op if the frame already ran or was
already cancelled. The handle is an `IScheduledHandle`, the same type every
other `@solidora/time` timer returns.

## Simulated frames

On a deterministic time provider, frames are simulated against the runtime's own
clock: a registered callback fires once "now" has moved forward by at least one
frame duration, and receives `clock.monotonicNow()` at that point. So a whole animation plays out inside `moveBy()`, with no real
waiting and no dependence on a display:

```ts
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native/deterministic";
import { addon } from "@solidora/time-addon-animation-frame/deterministic";

const timeProvider = createTimeProvider
  .for(adapter)
  .use(addon)
  .withHostFramesRate(90) // simulate 90 FPS instead of the default 60
  .asManual()
  .create();

let frames = 0;
const tick = () => {
  frames++;
  timeProvider.scheduler.animation.scheduleFrame(tick);
};
timeProvider.scheduler.animation.scheduleFrame(tick);

timeProvider.clock.moveBy({ milliseconds: 100 }); // ~9 frames at 90 FPS
```

`.withHostFramesRate(rate)` is contributed by the deterministic addon and
chains directly off `.use(addon)`, before you pick a strategy. It defaults to
`60` and throws on a rate that is zero or negative.

`scheduler.animation.pendingCount` counts the frames waiting to fire. Frames
are not timers: `scheduler.timers.pendingCount`, `moveTo("nextTimer")` and
`moveUntil("noTimers")` skip them, while `moveBy()` fires them — see
[Moving the Clock](/guide/moving-the-clock#stepping-through-timers).

## Where the API isn't available

The system addon constructs its timer eagerly and **throws** if the host has
no `requestAnimationFrame`/`cancelAnimationFrame` — plain Node.js, for instance.
That surfaces at `.create()`, not at the first frame request. The deterministic
addon never touches the host API, so it works everywhere, which is what makes
animation logic testable off a browser.

## Composing two independently configured instances

`addon` is a factory function: every call returns a fresh builder, so two
time providers configured with different frame rates never share state —
just call `.use(addon)` once per `@solidora/time`:

```ts
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native/deterministic";
import { addon } from "@solidora/time-addon-animation-frame/deterministic";

const fast = createTimeProvider.for(adapter).use(addon).withHostFramesRate(120).asManual().create();
const slow = createTimeProvider.for(adapter).use(addon).withHostFramesRate(24).asManual().create();
```

## The types

Inference covers ordinary use. If you need to write a type down, the addon
exports `IAnimationFrameApi` (the `scheduler.animation` facade) and
`WithAnimationFrameApi` for naming a time provider with this addon composed
in. Frame handles are the same `IScheduledHandle` every `@solidora/time`
timer returns — there's no addon-specific handle type:

```ts
import type {
  IAnimationFrameApi,
  WithAnimationFrameApi,
} from "@solidora/time-addon-animation-frame";

function animate(tp: ITimeProvider<Date> & WithAnimationFrameApi) {
  tp.scheduler.animation.scheduleFrame(() => {});
}
```

The implementation classes are exported too, for the rare case of building a
facade outside the addon pipeline: `SystemAnimationFrameScheduler` from the
root entry point, and `DeterministicAnimationFrameScheduler` from
`/deterministic`, which exposes a readable and writable `hostFramesRate`.
From `/deterministic`, `IAnimationFrameApi` and `WithAnimationFrameApi` add
`pendingCount`.

## With the compat addon

Compose [`addon-compat`](/addons/compat) before this one and it also gets
`requestAnimationFrame`/`cancelAnimationFrame` on its facade, delegating to
`scheduleFrame` and to the handle's `dispose()`:

```ts
const tp = createTimeProvider.for(adapter).use(compat).use(addon).create();
tp.compat.cancelAnimationFrame(tp.compat.requestAnimationFrame(() => draw()));
```

`WithAnimationFrameApi` declares those as an optional `compat?`, since they are
only there when both addons are composed — and only when compat is composed
first, because the facade they land on is its.
