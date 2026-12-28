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
  test-bench/              benchmarks of the built packages, measured in CI by CodSpeed
```

Each adapter depends only on `core` and its own date library; each addon
depends only on `core`.

## File layout

`core`, every adapter package and every addon package split their `src/` into
exactly two kinds of file, and no more than that:

- **`index.ts` / `deterministic.ts`** - the two public entry points of core
  and of every addon (see "Tree-shaking" below). Thin: a handful of
  re-exports. An adapter has only `index.ts`, which exports its `adapter`
  const, made by `defineAdapter()`/`defineUtcOnlyAdapter()` from its library.
- Everything else is grouped by what it actually _is_, not by how many
  interfaces or classes happen to be in it:
  - `types.ts` (core) holds every pure `interface`/`type` declaration -
    `IClock`, `IRuntime`, `IAdapter`, `IDateLibrary`, the builder contracts, all of it. A
    TypeScript type is erased entirely at compile time, so which file it's
    declared in has zero effect on a bundle: one interface per file adds
    navigation overhead without buying anything, so core keeps them in one
    place instead. `builders.ts` holds the builder/fluent-API contracts
    specifically (`ITimeProviderBuilder` and friends) - kept apart from
    `types.ts` only because it was already a single cohesive file before
    this reorganization and splitting it further wouldn't help readability.
  - Runtime code (classes) is split by which entry point actually needs it,
    because _that_ split is the one that matters for tree-shaking:
    `runtime-base.ts` / `builder-base.ts` hold what both entry points share;
    `native-*.ts` files hold what only `index.ts` reaches; `deterministic-*.ts`
    files hold what only `deterministic.ts` reaches. An adapter holds no
    runtime code at all: its `library.ts` is a plain object of date-library
    functions, the same for the native and the deterministic providers.

## Pipeline

```
Adapter
  -> createTimeProvider(adapter)   (core/src/builders/native-builder.ts,
                                    core/src/builders/deterministic-builder.ts)
  -> an entry builder: .use(addon()) for each addon
  -> a mode: .asNative() (native entry), .asArranged() / .asManual() (deterministic entry)
  -> mode settings (.withTimezone(), ...), then .create(); mode inputs go in the mode's callback
  -> a core Runtime handed the adapter's date library: NativeRuntime, or a
     DeterministicRuntime with a clock strategy: FixedRuntime for a fixed time (rejects
     timers), SequenceClock for a sequence, or ManualRuntime
  -> ITimeProvider { clock, converter, scheduler, timings }  (core/src/runtimes/runtime-base.ts)
```

Builders are immutable: `use()` and the mode settings return a new builder, so
one configured builder can be the base of several. Only the options handed to a
mode's callback are changed in place, as they don't outlive the callback.

A `Runtime` is a single object that implements `IClock`, `IConverter`, and
`ITimers` at once (`BaseRuntime.clock`/`.converter`/`.scheduler` all return
`this`); `ITimeProvider` just exposes those three facets as separate
properties. The four runtime kinds (native, fixed, manual, sequential) share
this shape and differ only in where `timestamp()` comes from and, for
manual, how it moves.

## What an adapter is

An adapter is data, not code: a date library described as a plain object of
functions, which core's runtimes call. `core/src/types/types.ts` declares
that shape once, as `IUtcDateLibrary` (and `IDateLibrary`, which adds local
time):

```typescript
interface IUtcDateLibrary<TDate> {
  utcNow(): TDate;
  timestampNow(): EpochMilliseconds; // the hot path: never derived from utcNow()
  utcFromTimestamp(timestamp: EpochMilliseconds): TDate;
  toTimestamp(time: string | number | TDate): EpochMilliseconds;
  addYears(time: TDate, years: number): TDate;
  addMonths(time: TDate, months: number): TDate;
  readonly calendarScheme?: ICalendarScheme<TDate>;
}

interface IDateLibrary<TDate> extends IUtcDateLibrary<TDate> {
  localNow(timezone: TimezoneDefinition): TDate;
  localFromTimestamp(timezone: TimezoneDefinition, timestamp: EpochMilliseconds): TDate;
}
```

Each adapter writes its library once, in `library.ts`, and exports
`defineAdapter(library)` (or `defineUtcOnlyAdapter(library)`), which checks
the members are there and freezes the result. Core owns everything else:
the monotonic clock, the timers, and which runtime reads the library. One
adapter therefore serves `createTimeProvider` from `@solidora/time` and from
`@solidora/time/deterministic` alike, and a library function never mutates a
date it is given.

## Why "full" and "UTC-only" adapters are two separate interface hierarchies

Not every date library can represent an arbitrary IANA timezone. Native
`Date` and plain `Moment.js` cannot; Day.js, Luxon, Moment.js +
moment-timezone, and Temporal can. `@solidora/time` reflects this with two
parallel hierarchies (`IAdapter`/`IDateLibrary`/`ITimeProvider`/`IClock` vs.
`IUtcOnlyAdapter`/`IUtcDateLibrary`/`IUtcOnlyTimeProvider`/`IUtcOnlyClock`) rather
than one interface with an optional or runtime-checked `localNow()`.

This is deliberate.  
The two hierarchies must stay separate rather than being merged behind a single `ITimeProvider<TDate>`
with an optional method:

- **It's a real, user-facing difference.** A "full" adapter's builder has
  `withTimezone()` and its clock `localNow()`; a UTC-only adapter's have
  neither. Collapsing the two into one signature would force one side to
  accept a timezone it can't honor or silently ignore one it needs.
- **The two are not distinguishable by a boolean check that TypeScript can
  narrow.** `IAdapter<TDate>` structurally satisfies
  `IUtcOnlyAdapter<TDate>`
  (a "full" adapter has every member a "UTC-only" one needs, plus more), so a
  conditional type or overload keyed only on the union of the two, without
  narrowing through the `supportsLocalTime` discriminant property first,
  resolves to the narrower branch for _both_ kinds - silently. Each `Adapter`
  therefore declares `readonly supportsLocalTime: true` or `readonly
  supportsLocalTime: false` as a literal-typed discriminant, and any code
  that needs to treat the two differently must narrow on it explicitly
  (`adapter.supportsLocalTime ? ... : ...`), even when, as in
  `createTimeProvider()`, both branches happen to call the same
  underlying expression - the branching still exists to make the _type_
  resolve correctly, not for the runtime value.

A UTC-only library has no `localNow()`/`localFromTimestamp()`; the runtime
throws "Operation not supported" when one would be needed, which nothing
reachable through the `IUtcOnlyTimeProvider`-typed surface can do.

## Addons

An adapter adapts a date library. An addon adds a capability the core knows
nothing about: cron schedules, idle callbacks, animation frames, ETA
estimates, or a native-shaped `compat` surface. A consumer composes one with
`.use(addon())` on the builder, before choosing the mode, or
`.use(addon(options))` to configure it:

```typescript
createTimeProvider(adapter).use(cronAddon()).asManual().create();
createTimeProvider(adapter)
  .use(animationFrameAddon({ hostFramesRate: 90 }))
  .asManual()
  .create();
```

`use()` takes the addon itself, never its factory: passing `addon` uncalled
would leave a generic factory's date type unknown, so it is a type error, and
a `TypeError` at run time. `.use(addon())` takes the addon's defaults. Each addon package exports an `addon()` factory from
both entry points - `addon.ts` behind `index.ts` for the native one,
`deterministic.ts` for the deterministic one. The two return the same addon
when the behavior is identical either way (cron and eta re-export it; compat
only differs in where `performance.getEntries()` reads), and different ones
when it isn't: the idle and animation addons need the host's real
`requestIdleCallback` on a native provider and a drainable queue on a
deterministic one, so they ship a `native-*-api.ts` and a
`deterministic-*-api.ts` side by side.

An addon is a plain object (`IAddon`, in core's `addons/addon.ts`): a `name`
(`use()` throws on a second addon of the same name) and an `attach(host)` that
runs once per created provider and returns what the addon adds:

```typescript
export function addon<TDate>(): IAddon<TDate, WithCronApi<TDate>> {
  return { name: "cron", attach: (host) => ({ scheduler: { cron: new CronApi<TDate>(host) } }) };
}
```

Three things decide how the addon behaves:

- **The host is not the provider.** `IAddonHost` holds only what an addon
  may use: the clock, timers, microtasks, timings, calendar scheme and
  `assertIsNotDisposed()`. A deterministic provider's host
  (`IDeterministicAddonHost`) also creates addon queues (`createQueue()`):
  entries that fire with the clock like timers, but that timers'
  `pendingCount`/`nextDueTime` and `moveUntil()` skip. Each queue is tagged
  with a symbol only it holds, so no addon can read another's entries; the
  idle addon drains its own, the animation addon counts its own frames.
- **Nested objects merge, and where they land is not a style choice.**
  Core merges a returned plain object into the provider's existing object of
  the same name, and adds anything else read-only; adding a member the
  provider already has throws. `scheduler` groups the members that return an
  `IScheduledHandle`, so cron, idle and animation return
  `{ scheduler: { cron } }` and so on, landing beside `timers` and
  `microtasks`. ETA returns no handle, and `compat` mirrors what a host
  global already offers, so both stay at the root.
- **One addon can extend what others added, in any order.** After every
  addon is attached, core calls each one's optional `complete(provider)` and
  merges its result the same way. Compat uses it to alias the idle and
  animation addons (`requestIdleCallback`, `requestAnimationFrame`) when the
  provider has them; those addons know nothing about compat. The created
  provider's type follows through a type-level rule the addon declares
  (`IAddonTypeRule`, a `this`-typed interface: TypeScript has no generic type
  parameters of its own): the builder collects the rules of every `use()` and
  `create()` applies them to the final type, so the aliases are typed exactly,
  never optional.

An addon has no lifecycle of its own: what it schedules goes through the
host's timers or queues, which the provider disposes with itself.

## Tree-shaking

`index.ts` (the production, native (real-time) entry) and
`deterministic.ts` (the deterministic entry, intended to be used in deterministic environments (tests))
are the _only_ boundary that matter for bundle size.

Every package is tested to be tree-shakable by `packages/test-treeshake` which checks against each of them, for every runtime, and asserts two things per adapter:

- A native-only consumer's bundle (`fixtures/native-only/<adapter>.ts`,
  built against core's `index.ts`) contains none of deterministic code markers.
- A deterministic consumer's bundle (`fixtures/deterministic/<adapter>.ts`, built against core's `deterministic.ts`,
  using `.asArranged()`/`.asManual()`) contains every one of
  those same markers.

An adapter has a single entry point: it holds no runtime code, so which
runtimes end up in a bundle depends only on which core entry is imported.

Those checks also ensure the core package itself is correctly tree-shaked.

Addons are checked from their own fixtures (`fixtures/with-<addon>-addon/`,
one `native.ts` and one `deterministic.ts` each). An addon that splits its
api in two - animation and idle - has to contribute only the class its
entry point names; one that shares a single api between both entries - cron,
eta and compat - still has to drag in only the matching runtime. The adapter
fixtures carry the reverse assertion: none of them imports an addon, so their
bundles must contain none of an addon's code.

## Scheduling

### Timers

Timers provide low-level time-based callback primitives. They arm callbacks for execution after a delay, repeatedly at an interval, or according to a callback-defined sequence of delays.

### Schedulers

Schedulers build higher-level execution policies on top of such primitives. A scheduler determines which work should execute and when according to domain-specific rules, such as cron expressions, ETA progression, or animation-frame opportunities.

`BaseDeterministicRuntime` (`core/src/runtimes/deterministic/`, like every
runtime class not exported) backs the deterministic runtimes. Timers insert into a `Heap` and then check only the just-inserted handle for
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
  parameterized spec functions (`testNativeRuntime`, `testFixedRuntime`,
  `testManualRuntime`, `testSequentialRuntime`, `testTimeProvider`,
  `testRuntimeBuilders`, ...), gating the local-time-specific assertions
  behind `describe.skipIf(!adapter.supportsLocalTime)` so the same suite runs
  against both kinds of adapter without duplicating it.
- `packages/test` has one file per adapter (`packages/test/src/adapter-*/all.test.ts`)
  that imports the built adapter and hands it to `testAll` from
  `test-shared`, which builds every runtime from it through the public
  builders.
- `packages/test-e2e` has one smoke test per adapter, run against the built
  `dist` output rather than source, to catch packaging/export mistakes that
  a source-level test wouldn't.
- Each addon has its own suite under `packages/addon-*/test/`, run against
  source. Behavior an adapter has to keep working once an addon is composed
  belongs in the shared spec instead, the way the cron addon's does:
  `test-shared/src/helpers/testCron.ts` is imported by all four runtime specs,
  so every adapter is exercised with the cron addon composed onto it.

Coverage (`vp test --coverage`) is enforced in CI; see the `Test` job
[`.github/workflows/push.yml`](.github/workflows/push.yml) runs.  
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

The only runtime dependency a published package may declare is `@solidora/core`, which declares
none itself. An adapter or addon declares only peer dependencies - `@solidora/time`, and the date
library it adapts - which your application installs and picks the version of. Nothing this
repository installs to build and test itself is reachable from a published package.
`vp run verify-packages` enforces that: it fails if a publishable package declares
`optionalDependencies` or any `dependencies` other than `@solidora/core`, and it runs in CI and
again before publishing.

The known advisories in the tree are in build and test tooling (`vite` and `esbuild` through
`vite-plus`), which no published package pulls in.
The shared dependency audit therefore fails a push only on an advisory it introduces, and
reports the existing ones in the Push run summary.

Two more checks report on this repository from outside its workflows, so there is nothing in
`.github/` to find them by and they are named here instead. **Socket Security** posts a project
report on every pull request, which is where the dependency SBOM lives, alongside
per-pull-request alerts. **GitHub code scanning** runs CodeQL over both the TypeScript sources
and the workflow files.
