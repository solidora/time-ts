# Architecture

This document orients contributors to how `@solidora/time` turns an adapter (an
adapter for a date library) into an `ITimeProvider`. For the public API and
the motivation behind it, see the [README](./README.md).

## Packages

The library is a monorepo split into one core package, one adapter
("adapter") package per supported date library, and one "addon" package per
capability layered on top of a runtime:

```
packages/
  core/                    @solidora/time         - abstractions, base classes, the builder
  adapter-native/           @solidora/time-adapter-native - native Date (UTC-only)
  adapter-dayjs/            @solidora/time-adapter-dayjs  - Day.js
  adapter-luxon/            @solidora/time-adapter-luxon  - Luxon
  adapter-moment/           @solidora/time-adapter-moment - Moment.js (UTC-only)
  adapter-moment-timezone/  @solidora/time-adapter-moment-timezone - Moment.js + moment-timezone
  adapter-temporal/         @solidora/time-adapter-temporal - Temporal (@js-temporal/polyfill)
  addon-animation-frame/   @solidora/time-addon-animation-frame - scheduler.animation
  addon-compat/            @solidora/time-addon-compat - compat, the native-shaped surface
  addon-cron/              @solidora/time-addon-cron   - scheduler.cron
  addon-eta/               @solidora/time-addon-eta    - eta
  addon-idle/              @solidora/time-addon-idle   - scheduler.idle
  test-shared/             behavior specs shared by every adapter's test suite
  test/                    per-adapter test entry points, each running the shared specs
  test-e2e/                one smoke test per adapter against its built dist output
  test-treeshake/          per-adapter and per-addon bundle assertions - see "Tree-shaking" below
```

`core` has no runtime dependencies. Each adapter depends only on `core` and
its own date library; each addon depends only on `core`.

## File layout

`core`, every adapter package and every addon package split their `src/` into
exactly two kinds of file, and no more than that:

- **`index.ts` / `deterministic.ts`** - the two public entry points (see
  "Tree-shaking" below). Thin: a handful of re-exports plus, for an adapter,
  the date-library setup (e.g. `dayjs.extend(...)`) and the exported
  `adapter` const.
- Everything else is grouped by what it actually _is_, not by how many
  interfaces or classes happen to be in it:
  - `types.ts` (core) holds every pure `interface`/`type` declaration -
    `IClock`, `IRuntime`, `ISystemAdapter`, the builder contracts, all of it. A
    TypeScript type is erased entirely at compile time, so which file it's
    declared in has zero effect on a bundle: one interface per file adds
    navigation overhead without buying anything, so core keeps them in one
    place instead. `builders.ts` holds the builder/fluent-API contracts
    specifically (`IRuntimeBuilder` and friends) - kept apart from
    `types.ts` only because it was already a single cohesive file before
    this reorganization and splitting it further wouldn't help readability.
  - Runtime code (classes) is split by which entry point actually needs it,
    because _that_ split is the one that matters for tree-shaking:
    `runtime-base.ts` / `builder-base.ts` hold what both entry points share;
    `system-*.ts` files hold what only `index.ts` reaches; `deterministic-*.ts`
    files hold what only `deterministic.ts` reaches. An adapter follows the
    same split: `runtime-helper.ts` (the shared `RuntimeHelper`), `system.ts`
    (`SystemAdapter` + `SystemRuntime`), `deterministic-runtimes.ts`
    (`DeterministicAdapter` + `Fixed`/`Manual`/`SequentialRuntime`).

## Pipeline

```
Adapter
  -> RuntimeBuilder.for(adapter)   (core/src/builders/system-builder.ts,
                                    core/src/builders/deterministic-builder.ts)
  -> a PluggedRuntimeBuilder
  -> .create() / .asFixed() / .asManual() / .asSequential()
  -> a Runtime (adapter's system.ts/deterministic-runtimes.ts, extending a
     core Base* class from system-runtime.ts/deterministic-runtime.ts)
  -> ITimeProvider { clock, converter, scheduler, timings }  (core/src/runtimes/runtime-base.ts)
```

A `Runtime` is a single object that implements `IClock`, `IConverter`, and
`ITimers` at once (`BaseRuntime.clock`/`.converter`/`.scheduler` all return
`this`); `ITimeProvider` just exposes those three facets as separate
properties. The four runtime kinds (system, fixed, manual, sequential) share
this shape and differ only in where `timestamp()` comes from and, for
manual, how it moves.

## How we avoid duplication in adapters codebase

Every adapter needs the same three conversions between its date library's
value and `@solidora/time`'s internal representation: to a timestamp, to a UTC
value, to a local value for a given timezone.

In order to share this behavior, `core/src/types/types.ts` declares that shape once, as `ITimeConverter`:

```typescript
interface ITimeConverter<TDate> {
  convertToTimestamp(time: string | number | TDate): number;
  convertToUtcDate(time: string | number | TDate): TDate;
  convertToLocalDate(timezone: TimezoneDefinition, time: string | number | TDate): TDate;
}
```

`BaseRuntime` takes an `ITimeConverter<TDate>` in its constructor and
implements the three conversion hooks by delegating to it. Each adapter
writes the conversions exactly once, as a `RuntimeHelper` class (in its own
`runtime-helper.ts`) whose static methods happen to match `ITimeConverter`'s
shape - a class value structurally satisfies the interface via its static
side, so no wrapping is needed. Each of the adapter's four runtime classes
(`SystemRuntime` in `system.ts`; `FixedRuntime`/`ManualRuntime`/
`SequentialRuntime` in `deterministic-runtimes.ts`) then does nothing but
forward its own constructor arguments plus `RuntimeHelper` into the matching
`Base*Runtime` constructor:

```typescript
export class FixedRuntime extends BaseFixedRuntime<Date> {
  constructor(localTimezone: TimezoneDefinition, fixedTime: string | number | Date) {
    super(localTimezone, fixedTime, RuntimeHelper);
  }
}
```

## Why "full" and "UTC-only" adapters are two separate interface hierarchies

Not every date library can represent an arbitrary IANA timezone. Native
`Date` and plain `Moment.js` cannot; Day.js, Luxon, Moment.js +
moment-timezone, and Temporal can. `@solidora/time` reflects this with two
parallel hierarchies (`ISystemAdapter`/`IRuntime`/`IClock` vs.
`IUtcOnlySystemAdapter`/`IUtcOnlyRuntime`/`IUtcOnlyClock`, and the same pair for
the deterministic adapters) rather than one interface with an optional
or runtime-checked `localNow()`.

This is deliberate.  
The two hierarchies must stay separate rather than being merged behind a single `IRuntime<TDate>`
with an optional method:

- **It's a real, user-facing arity difference.** A "full" adapter's
  `createSystemRuntime(localTimezone)` requires a timezone argument; a
  UTC-only adapter's `createSystemRuntime()` takes none. Collapsing the two
  into one signature would force one side to accept a parameter it can't
  honor or silently ignore one it needs.
- **The two are not distinguishable by a boolean check that TypeScript can
  narrow.** `ISystemAdapter<TDate>` structurally satisfies
  `IUtcOnlySystemAdapter<TDate>`
  (a "full" adapter has every member a "UTC-only" one needs, plus more), so a
  conditional type or overload keyed only on the union of the two, without
  narrowing through the `supportsLocalTime` discriminant property first,
  resolves to the narrower branch for _both_ kinds - silently. Each `Adapter`
  therefore declares `readonly supportsLocalTime: true` or `readonly
  supportsLocalTime: false` as a literal-typed discriminant, and any code
  that needs to treat the two differently must narrow on it explicitly
  (`adapter.supportsLocalTime ? ... : ...`), even when, as in
  `RuntimeBuilder.for()`, both branches happen to call the same
  underlying expression - the branching still exists to make the _type_
  resolve correctly, not for the runtime value.

A UTC-only adapter's `Runtime` still has to satisfy `BaseRuntime`'s abstract
`localNow()`, because `BaseRuntime` is shared by both hierarchies; it does so
with an implementation that throws, which is correct (nothing reachable
through the adapter's public `IUtcOnlyRuntime`-typed surface can call it) but
also means that method is intentionally never exercised by the test suite.
If you're looking at coverage and wondering why `adapter-native` and
`adapter-moment` aren't at 100%, this is why.

## Addons

An adapter adapts a date library. An addon adds a capability the core knows
nothing about: cron schedules, idle callbacks, animation frames, ETA
estimates, or a native-shaped `compat` surface. A consumer composes one with
`.use(addon)` on the builder, before choosing the strategy:

```typescript
createTimeProvider.for(adapter).use(cronAddon).asManual().create();
```

Each addon package exports an `addon()` factory from both entry points -
`addon.ts` behind `index.ts` for the system one, `deterministic.ts` for the
deterministic one - returning an `IAddonBuilder` whose `create()` builds the
addon instance. The two build the same class when the behavior is identical
either way (`CronScheduler`, `CompatRuntime`, `EtaScheduler`), and different
ones when it isn't: the idle and animation addons need the host's real
`requestIdleCallback` on a system runtime and a drainable queue on a
deterministic one, so they ship a `system-*-scheduler.ts` and a
`deterministic-*-scheduler.ts` side by side.

An addon extends `AddonBase` and does its work in `applyToRuntimeImpl`, which
calls `AddonHelper.extendRuntimeWithProperty` once per property it
contributes:

```typescript
applyToRuntimeImpl(runtime: IRuntime<TDate>): void {
  AddonHelper.extendRuntimeWithProperty(
    runtime,
    "scheduler.cron",
    { schedule: this.schedule.bind(this) },
    this,
  );
}
```

Three things about that call decide how the addon behaves:

- **The path is dotted, and where it points is not a style choice.**
  `scheduler` groups the members that return an `IScheduledHandle`, so cron,
  idle and animation pass `"scheduler.cron"`, `"scheduler.idle"` and
  `"scheduler.animation"`, landing beside `timers` and `microtasks`. ETA
  returns no handle, and `compat` mirrors what a host global already offers,
  so both pass a bare name and stay at the root.
- **The facade is not the addon.** The third argument is the object a
  consumer reaches through `runtime.scheduler.cron`. The addon instance
  itself also carries `.runtime`, `.applyToRuntime` and `.dispose`, which a
  consumer has no business calling, so it goes in separately as the fourth
  argument - which is also what registers it to be disposed with the runtime.
- **One addon can contribute to another's facade**, via the optional fifth
  argument. The animation and idle addons add native-shaped aliases to
  `compat` (`requestAnimationFrame`, `requestIdleCallback`), passing `true` so
  the call turns into a no-op when the compat addon was not composed, or was
  composed after them. A property added that way is declared optional
  (`compat?:`) in the addon's public type, since whether it exists depends on
  what else the consumer composed.

`AddonBase` caches `runtime.scheduler.timers`, `.clock`,
`.scheduler.microtasks` and `.timings` behind protected getters, so an
addon scheduling on a hot path doesn't walk the facet chain on every call.

## Tree-shaking

`index.ts` (the production, system (real-time) entry) and
`deterministic.ts` (the deterministic entry, intended to be used in deterministic environments (tests))
are the _only_ boundary that matter for bundle size.

Every package is tested to be tree-shakable by `packages/test-treeshake` which checks against each of them, for every runtime, and asserts two things per adapter:

- A system-only consumer's bundle (`fixtures/system-only/<adapter>.ts`,
  built against `index.ts`) contains none of deterministic code markers.
- A deterministic consumer's bundle (`fixtures/deterministic/<adapter>.ts`, built against `deterministic.ts`,
  using `.asFixed()`/`.asManual()`/`.asSequential()`) contains every one of
  those same markers.

Those checks also ensure the core package itself is correctly tree-shaked.

Addons are checked from their own fixtures (`fixtures/with-<addon>-addon/`,
one `system.ts` and one `deterministic.ts` each). An addon that splits its
scheduler in two - animation and idle - has to contribute only the class its
entry point names; one that shares a single class between both entries - cron,
eta and compat - still has to drag in only the matching runtime. The adapter
fixtures carry the reverse assertion: none of them imports an addon, so their
bundles must contain none of an addon's code.

## Scheduling

### Timers

Timers provide low-level time-based callback primitives. They arm callbacks for execution after a delay, repeatedly at an interval, or according to a callback-defined sequence of delays.

### Schedulers

Schedulers build higher-level execution policies on top of such primitives. A scheduler determines which work should execute and when according to domain-specific rules, such as cron expressions, ETA progression, or animation-frame opportunities.

`BaseDeterministicRuntime` (`core/src/runtimes/deterministic-runtime.ts`, not
re-exported - only `BaseFixedRuntime`/`BaseManualRuntime`/
`BaseSequentialRuntime` are part of the public `deterministic.ts` surface)
backs the fixed, manual, and sequential runtimes. Timers insert into a `Heap` and then check only the just-inserted handle for
firing immediately (a zero or negative delay fires synchronously on
registration) - not the whole pending set, since nothing already pending can
have newly become due from an insert alone. Moving time (via `moveBy()`,
`moveTo()` or `moveUntil()` on the manual runtime, or moving through a
sequential runtime's timestamps) does scan the full pending set, since any
number of entries may have become due at once. On a `flow` move, a repeating
interval whose delay is smaller than the move re-fires as many times as would
fit; on a `sleep` move it fires once, like a host waking up. The heap is keyed
on monotonic time plus a wall offset, so a `snap` only shifts that offset.

## Testing

- `packages/test-shared` defines the behavior every adapter must satisfy as
  parameterized spec functions (`testSystemRuntime`, `testFixedRuntime`,
  `testManualRuntime`, `testSequentialRuntime`, `testTimeProvider`,
  `testRuntimeBuilders`, ...), gating the local-time-specific assertions
  behind `describe.skipIf(!adapter.supportsLocalTime)` so the same suite runs
  against both kinds of adapter without duplicating it.
- `packages/test` has one file per adapter (`packages/test/src/adapter-*/all.test.ts`)
  that imports the built adapter and hands it to `testAll` from
  `test-shared`.
- `packages/test-e2e` has one smoke test per adapter, run against the built
  `dist` output rather than source, to catch packaging/export mistakes that
  a source-level test wouldn't.
- Each addon has its own suite under `packages/addon-*/test/`, run against
  source. Behavior an adapter has to keep working once an addon is composed
  belongs in the shared spec instead, the way the cron addon's does:
  `test-shared/src/helpers/testCron.ts` is imported by all four runtime specs,
  so every adapter is exercised with the cron addon composed onto it.

Coverage (`vp test --coverage`) is enforced in CI; see the `build-test` job
in [`.github/workflows/push.yml`](.github/workflows/push.yml).  
The enforced code coverage target is 100%.

Cyclomatic complexity and CRAP scores are computed as part of the code coverage step.  
The enforced CRAP score target is below 6.

## Security model

Vulnerabilities are reported privately, as the organization's
[SECURITY.md](https://github.com/solidora/.github/blob/main/SECURITY.md) describes. This
section is what is specific to this repository.

### Scope

`@solidora/time` is a library for injecting time, timers, and timezone
handling into applications; it has no network, filesystem, or process
surface of its own. Reports about the packages under `packages/*`
(`@solidora/time`, the `@solidora/time-adapter-*` adapters and the
`@solidora/time-addon-*` packages) are in scope. Reports about a third-party date library an adapter adapts (`dayjs`,
`luxon`, `moment`, `moment-timezone`, `@js-temporal/polyfill`) should go to
that project instead, unless the issue is specifically in how
`@solidora/time` uses it.

### Input validation and the trust boundary

`@solidora/time` is not a validation layer. Validate untrusted date, duration
and timezone input in your application, before it reaches the library.

What the library does check:

- `TimeInputValidator.assertValid()` rejects `undefined`, `null`, `NaN` and
  empty or whitespace-only strings for a time value.
- `toDuration()` and `toInstant()` reject a spec whose fields don't add up to
  a finite number of milliseconds; `toInstant()` also rejects a negative field.
- An adapter rejects a timezone its own date library can't resolve.
- `@solidora/time-addon-cron` parses expressions strictly: it never evaluates
  them, and it rejects a field that is malformed or out of range for the
  calendar behind the runtime.

What it does not check:

- Whether an arbitrary `TDate` value is semantically valid. That belongs to
  the date library an adapter adapts, and is reported however that library
  reports it.
- The magnitude of a finite duration. A caller can schedule a timer an
  arbitrary distance into the future.

The branded `DurationMilliseconds` and `EpochMilliseconds` types are
compile-time constructs. They disappear at runtime and stop nothing that
reaches the library from JavaScript, from `any`, or across a network boundary.

### Dependencies

Every published package declares **no runtime dependencies**. An adapter or addon declares only
peer dependencies - `@solidora/time`, and the date library it adapts - which your application
installs and picks the version of. Nothing this repository installs to build and test itself is
reachable from a published package. `vp run verify-packages` enforces that: it fails if a
publishable package declares `dependencies` or `optionalDependencies`, and it runs in CI and
again before publishing.

The known advisories in the tree are in build and test tooling (`vite` and `esbuild` through
`vite-plus` and `vitepress`, the website's test tooling), which no published package pulls in.
The shared dependency audit therefore fails a push only on an advisory it introduces, and
reports the existing ones in the Push run summary.

Two more checks report on this repository from outside its workflows, so there is nothing in
`.github/` to find them by and they are named here instead. **Socket Security** posts a project
report on every pull request, which is where the dependency SBOM lives, alongside
per-pull-request alerts. **GitHub code scanning** runs CodeQL over both the TypeScript sources
and the workflow files.
