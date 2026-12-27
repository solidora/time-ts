# Changelog

> Aggregated view of every published package's changelog, generated automatically from `packages/*/CHANGELOG.md` after each release. Only the section between the markers below is auto-managed - edit the relevant package's own changelog instead of editing it directly.

<!-- aggregate-changelog:start -->

## 2026-12-27

### @solidora/time 0.3.0

### ⚠ BREAKING CHANGES

* **core:** use(), withTimezone(), withHostTimezone() and withDefaultTimezone() no longer change the builder they are called on: use the builder they return. Chained calls work as before.

### Features

* **core:** return a new builder from use() and the timezone settings ([#203](https://github.com/solidora/time-ts/issues/203)) ([bb5d454](https://github.com/solidora/time-ts/commit/bb5d454b7194ee355d271db1a016c2f4c15249c2))

### @solidora/time-adapter-dayjs 0.3.0

### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

### @solidora/time-adapter-luxon 0.3.0

### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

### @solidora/time-adapter-moment 0.3.0

### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

### @solidora/time-adapter-moment-timezone 0.3.0

### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

### @solidora/time-adapter-native 0.3.0

### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

### @solidora/time-adapter-temporal 0.3.0

### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* **adapter-temporal:** accept timestamps with a fraction of a millisecond ([#285](https://github.com/solidora/time-ts/issues/285)) ([f455bed](https://github.com/solidora/time-ts/commit/f455bed66094369cc05d334ecb52d932113a189c)), refs [#219](https://github.com/solidora/time-ts/issues/219)
* require @solidora/time ^0.3.0 as peer dependency

### @solidora/time-addon-animation-frame 0.3.0

### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

### @solidora/time-addon-compat 0.3.0

### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

### @solidora/time-addon-cron 0.3.0

### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

### @solidora/time-addon-eta 0.3.0

### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

### @solidora/time-addon-idle 0.3.0

### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

## 2026-12-22

### @solidora/time 0.2.0

### ⚠ BREAKING CHANGES

* **core:** a provider with withFixedTime() throws when a timer is scheduled, also through the cron, eta and compat addons. Use asManual() or withTimeSequence() for timers.
* **core:** ScheduledHandleKind and IDefaultCalendarScheme are no longer exported. DefaultCalendarScheme and CalendarSchemeFieldsHelper are no longer exported from @solidora/time/deterministic: import them from @solidora/time. convertToUtc() and convertToLocal() no longer take a plain number: pass EpochMilliseconds, from toInstant() for example.
* withFixedTime(), withInitialTime() and withMoveUntilTimersLimit() move into the callback passed to asArranged() or asManual(), and asArranged() needs a declared time (there is no implicit fixed clock at the Unix epoch).
* **core:** adapter packages no longer have a /deterministic entry; import adapter from the package root. The adapter and runtime base classes are removed; custom adapters are library objects for defineAdapter().
* **core:** advance() and IAdvanceOptions are removed; use moveBy() and IMoveSpec.
* **core:** createTimeProvider.for(adapter) is now createTimeProvider(adapter); custom addons implement IAddon/IDeterministicAddon.
* **core:** add .asNative() before the settings and create() of system providers, move deterministic withTimezone() after the mode, and call addon factories in use().
* **core:** I*RuntimeBuilder types are renamed to I*TimeProviderBuilder; ScheduledHandle is no longer exported.
* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast".
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* **core:** addons attach to a host and createTimeProvider(adapter) replaces .for() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** explain invalid mode callbacks and moveUntil limits ([dd7b59f](https://github.com/solidora/time-ts/commit/dd7b59f0ac47753bc5a801bf94c197a5275a9e78))
* **core:** force the asNative() mode and take only called addons in use() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** make adapters plain date-library objects, one adapter per package ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** read arranged time sequences with @solidora/core ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** throw when a timer is scheduled on a fixed clock ([#277](https://github.com/solidora/time-ts/issues/277)) ([f71fc08](https://github.com/solidora/time-ts/commit/f71fc089a05e6dba7e6eb154a7c6dfd63d46fced))
* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))
* take arranged and manual inputs in callbacks passed to asArranged() and asManual() ([#274](https://github.com/solidora/time-ts/issues/274)) ([12b32dc](https://github.com/solidora/time-ts/commit/12b32dc56e7dcb7bd615491de52dc434a30d4977))


### Bug Fixes

* **core:** convert times when they are declared, not in create() ([#275](https://github.com/solidora/time-ts/issues/275)) ([dd7b59f](https://github.com/solidora/time-ts/commit/dd7b59f0ac47753bc5a801bf94c197a5275a9e78))
* support Deno's npm performance object, which lacks getEntries before 2.4 ([#244](https://github.com/solidora/time-ts/issues/244)) ([ddabc1c](https://github.com/solidora/time-ts/commit/ddabc1cfd15eddba2f27e9e71b33818a49261eee))


### Performance Improvements

* **core:** create providers with addons faster ([f71fc08](https://github.com/solidora/time-ts/commit/f71fc089a05e6dba7e6eb154a7c6dfd63d46fced))


### Code Refactoring

* **core:** name builder types after the time provider and trim the exports ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** pick deterministic clocks by strategy and remove advance() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** remove unneeded exports and the deprecated number overloads ([#278](https://github.com/solidora/time-ts/issues/278)) ([f71fc08](https://github.com/solidora/time-ts/commit/f71fc089a05e6dba7e6eb154a7c6dfd63d46fced))

### @solidora/time-adapter-dayjs 0.2.0

### ⚠ BREAKING CHANGES

* withFixedTime(), withInitialTime() and withMoveUntilTimersLimit() move into the callback passed to asArranged() or asManual(), and asArranged() needs a declared time (there is no implicit fixed clock at the Unix epoch).
* **core:** adapter packages no longer have a /deterministic entry; import adapter from the package root. The adapter and runtime base classes are removed; custom adapters are library objects for defineAdapter().
* **core:** advance() and IAdvanceOptions are removed; use moveBy() and IMoveSpec.
* **core:** createTimeProvider.for(adapter) is now createTimeProvider(adapter); custom addons implement IAddon/IDeterministicAddon.
* **core:** add .asNative() before the settings and create() of system providers, move deterministic withTimezone() after the mode, and call addon factories in use().
* **core:** I*RuntimeBuilder types are renamed to I*TimeProviderBuilder; ScheduledHandle is no longer exported.
* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast".
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* **core:** addons attach to a host and createTimeProvider(adapter) replaces .for() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** force the asNative() mode and take only called addons in use() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** make adapters plain date-library objects, one adapter per package ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** read arranged time sequences with @solidora/core ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))
* take arranged and manual inputs in callbacks passed to asArranged() and asManual() ([#274](https://github.com/solidora/time-ts/issues/274)) ([12b32dc](https://github.com/solidora/time-ts/commit/12b32dc56e7dcb7bd615491de52dc434a30d4977))


### Code Refactoring

* **core:** name builder types after the time provider and trim the exports ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** pick deterministic clocks by strategy and remove advance() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))

### Dependencies

* accept @solidora/time ^0.2.0 as peer dependency

### @solidora/time-adapter-luxon 0.2.0

### ⚠ BREAKING CHANGES

* withFixedTime(), withInitialTime() and withMoveUntilTimersLimit() move into the callback passed to asArranged() or asManual(), and asArranged() needs a declared time (there is no implicit fixed clock at the Unix epoch).
* **core:** adapter packages no longer have a /deterministic entry; import adapter from the package root. The adapter and runtime base classes are removed; custom adapters are library objects for defineAdapter().
* **core:** advance() and IAdvanceOptions are removed; use moveBy() and IMoveSpec.
* **core:** createTimeProvider.for(adapter) is now createTimeProvider(adapter); custom addons implement IAddon/IDeterministicAddon.
* **core:** add .asNative() before the settings and create() of system providers, move deterministic withTimezone() after the mode, and call addon factories in use().
* **core:** I*RuntimeBuilder types are renamed to I*TimeProviderBuilder; ScheduledHandle is no longer exported.
* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast".
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* **core:** addons attach to a host and createTimeProvider(adapter) replaces .for() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** force the asNative() mode and take only called addons in use() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** make adapters plain date-library objects, one adapter per package ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** read arranged time sequences with @solidora/core ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))
* take arranged and manual inputs in callbacks passed to asArranged() and asManual() ([#274](https://github.com/solidora/time-ts/issues/274)) ([12b32dc](https://github.com/solidora/time-ts/commit/12b32dc56e7dcb7bd615491de52dc434a30d4977))


### Code Refactoring

* **core:** name builder types after the time provider and trim the exports ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** pick deterministic clocks by strategy and remove advance() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))

### Dependencies

* accept @solidora/time ^0.2.0 as peer dependency

### @solidora/time-adapter-moment 0.2.0

### ⚠ BREAKING CHANGES

* withFixedTime(), withInitialTime() and withMoveUntilTimersLimit() move into the callback passed to asArranged() or asManual(), and asArranged() needs a declared time (there is no implicit fixed clock at the Unix epoch).
* **core:** adapter packages no longer have a /deterministic entry; import adapter from the package root. The adapter and runtime base classes are removed; custom adapters are library objects for defineAdapter().
* **core:** advance() and IAdvanceOptions are removed; use moveBy() and IMoveSpec.
* **core:** createTimeProvider.for(adapter) is now createTimeProvider(adapter); custom addons implement IAddon/IDeterministicAddon.
* **core:** add .asNative() before the settings and create() of system providers, move deterministic withTimezone() after the mode, and call addon factories in use().
* **core:** I*RuntimeBuilder types are renamed to I*TimeProviderBuilder; ScheduledHandle is no longer exported.
* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast".
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* **core:** addons attach to a host and createTimeProvider(adapter) replaces .for() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** force the asNative() mode and take only called addons in use() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** make adapters plain date-library objects, one adapter per package ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** read arranged time sequences with @solidora/core ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))
* take arranged and manual inputs in callbacks passed to asArranged() and asManual() ([#274](https://github.com/solidora/time-ts/issues/274)) ([12b32dc](https://github.com/solidora/time-ts/commit/12b32dc56e7dcb7bd615491de52dc434a30d4977))


### Code Refactoring

* **core:** name builder types after the time provider and trim the exports ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** pick deterministic clocks by strategy and remove advance() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))

### Dependencies

* accept @solidora/time ^0.2.0 as peer dependency

### @solidora/time-adapter-moment-timezone 0.2.0

### ⚠ BREAKING CHANGES

* withFixedTime(), withInitialTime() and withMoveUntilTimersLimit() move into the callback passed to asArranged() or asManual(), and asArranged() needs a declared time (there is no implicit fixed clock at the Unix epoch).
* **core:** adapter packages no longer have a /deterministic entry; import adapter from the package root. The adapter and runtime base classes are removed; custom adapters are library objects for defineAdapter().
* **core:** advance() and IAdvanceOptions are removed; use moveBy() and IMoveSpec.
* **core:** createTimeProvider.for(adapter) is now createTimeProvider(adapter); custom addons implement IAddon/IDeterministicAddon.
* **core:** add .asNative() before the settings and create() of system providers, move deterministic withTimezone() after the mode, and call addon factories in use().
* **core:** I*RuntimeBuilder types are renamed to I*TimeProviderBuilder; ScheduledHandle is no longer exported.
* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast".
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* **core:** addons attach to a host and createTimeProvider(adapter) replaces .for() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** force the asNative() mode and take only called addons in use() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** make adapters plain date-library objects, one adapter per package ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** read arranged time sequences with @solidora/core ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))
* take arranged and manual inputs in callbacks passed to asArranged() and asManual() ([#274](https://github.com/solidora/time-ts/issues/274)) ([12b32dc](https://github.com/solidora/time-ts/commit/12b32dc56e7dcb7bd615491de52dc434a30d4977))


### Code Refactoring

* **core:** name builder types after the time provider and trim the exports ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** pick deterministic clocks by strategy and remove advance() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))

### Dependencies

* accept @solidora/time ^0.2.0 as peer dependency

### @solidora/time-adapter-native 0.2.0

### ⚠ BREAKING CHANGES

* withFixedTime(), withInitialTime() and withMoveUntilTimersLimit() move into the callback passed to asArranged() or asManual(), and asArranged() needs a declared time (there is no implicit fixed clock at the Unix epoch).
* **core:** adapter packages no longer have a /deterministic entry; import adapter from the package root. The adapter and runtime base classes are removed; custom adapters are library objects for defineAdapter().
* **core:** advance() and IAdvanceOptions are removed; use moveBy() and IMoveSpec.
* **core:** createTimeProvider.for(adapter) is now createTimeProvider(adapter); custom addons implement IAddon/IDeterministicAddon.
* **core:** add .asNative() before the settings and create() of system providers, move deterministic withTimezone() after the mode, and call addon factories in use().
* **core:** I*RuntimeBuilder types are renamed to I*TimeProviderBuilder; ScheduledHandle is no longer exported.
* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast".
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* **core:** addons attach to a host and createTimeProvider(adapter) replaces .for() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** force the asNative() mode and take only called addons in use() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** make adapters plain date-library objects, one adapter per package ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** read arranged time sequences with @solidora/core ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))
* take arranged and manual inputs in callbacks passed to asArranged() and asManual() ([#274](https://github.com/solidora/time-ts/issues/274)) ([12b32dc](https://github.com/solidora/time-ts/commit/12b32dc56e7dcb7bd615491de52dc434a30d4977))


### Code Refactoring

* **core:** name builder types after the time provider and trim the exports ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** pick deterministic clocks by strategy and remove advance() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))

### Dependencies

* accept @solidora/time ^0.2.0 as peer dependency

### @solidora/time-adapter-temporal 0.2.0

### ⚠ BREAKING CHANGES

* **core:** adapter packages no longer have a /deterministic entry; import adapter from the package root. The adapter and runtime base classes are removed; custom adapters are library objects for defineAdapter().
* **core:** advance() and IAdvanceOptions are removed; use moveBy() and IMoveSpec.
* **core:** createTimeProvider.for(adapter) is now createTimeProvider(adapter); custom addons implement IAddon/IDeterministicAddon.
* **core:** add .asNative() before the settings and create() of system providers, move deterministic withTimezone() after the mode, and call addon factories in use().
* **core:** I*RuntimeBuilder types are renamed to I*TimeProviderBuilder; ScheduledHandle is no longer exported.
* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast".
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* **core:** addons attach to a host and createTimeProvider(adapter) replaces .for() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** force the asNative() mode and take only called addons in use() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** make adapters plain date-library objects, one adapter per package ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** read arranged time sequences with @solidora/core ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))


### Code Refactoring

* **core:** name builder types after the time provider and trim the exports ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** pick deterministic clocks by strategy and remove advance() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))

### Dependencies

* accept @solidora/time ^0.2.0 as peer dependency

### @solidora/time-addon-animation-frame 0.2.0

### ⚠ BREAKING CHANGES

* withFixedTime(), withInitialTime() and withMoveUntilTimersLimit() move into the callback passed to asArranged() or asManual(), and asArranged() needs a declared time (there is no implicit fixed clock at the Unix epoch).
* **core:** adapter packages no longer have a /deterministic entry; import adapter from the package root. The adapter and runtime base classes are removed; custom adapters are library objects for defineAdapter().
* **core:** advance() and IAdvanceOptions are removed; use moveBy() and IMoveSpec.
* **core:** createTimeProvider.for(adapter) is now createTimeProvider(adapter); custom addons implement IAddon/IDeterministicAddon.
* **core:** add .asNative() before the settings and create() of system providers, move deterministic withTimezone() after the mode, and call addon factories in use().
* **core:** I*RuntimeBuilder types are renamed to I*TimeProviderBuilder; ScheduledHandle is no longer exported.
* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast".
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* **core:** addons attach to a host and createTimeProvider(adapter) replaces .for() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** force the asNative() mode and take only called addons in use() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** make adapters plain date-library objects, one adapter per package ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** read arranged time sequences with @solidora/core ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))
* take arranged and manual inputs in callbacks passed to asArranged() and asManual() ([#274](https://github.com/solidora/time-ts/issues/274)) ([12b32dc](https://github.com/solidora/time-ts/commit/12b32dc56e7dcb7bd615491de52dc434a30d4977))


### Code Refactoring

* **core:** name builder types after the time provider and trim the exports ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** pick deterministic clocks by strategy and remove advance() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))

### Dependencies

* accept @solidora/time ^0.2.0 as peer dependency

### @solidora/time-addon-compat 0.2.0

### ⚠ BREAKING CHANGES

* **core:** a provider with withFixedTime() throws when a timer is scheduled, also through the cron, eta and compat addons. Use asManual() or withTimeSequence() for timers.
* **core:** ScheduledHandleKind and IDefaultCalendarScheme are no longer exported. DefaultCalendarScheme and CalendarSchemeFieldsHelper are no longer exported from @solidora/time/deterministic: import them from @solidora/time. convertToUtc() and convertToLocal() no longer take a plain number: pass EpochMilliseconds, from toInstant() for example.
* withFixedTime(), withInitialTime() and withMoveUntilTimersLimit() move into the callback passed to asArranged() or asManual(), and asArranged() needs a declared time (there is no implicit fixed clock at the Unix epoch).
* **core:** adapter packages no longer have a /deterministic entry; import adapter from the package root. The adapter and runtime base classes are removed; custom adapters are library objects for defineAdapter().
* **core:** advance() and IAdvanceOptions are removed; use moveBy() and IMoveSpec.
* **core:** createTimeProvider.for(adapter) is now createTimeProvider(adapter); custom addons implement IAddon/IDeterministicAddon.
* **core:** add .asNative() before the settings and create() of system providers, move deterministic withTimezone() after the mode, and call addon factories in use().
* **core:** I*RuntimeBuilder types are renamed to I*TimeProviderBuilder; ScheduledHandle is no longer exported.
* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast".
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* **core:** addons attach to a host and createTimeProvider(adapter) replaces .for() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** force the asNative() mode and take only called addons in use() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** make adapters plain date-library objects, one adapter per package ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** read arranged time sequences with @solidora/core ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** throw when a timer is scheduled on a fixed clock ([#277](https://github.com/solidora/time-ts/issues/277)) ([f71fc08](https://github.com/solidora/time-ts/commit/f71fc089a05e6dba7e6eb154a7c6dfd63d46fced))
* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))
* take arranged and manual inputs in callbacks passed to asArranged() and asManual() ([#274](https://github.com/solidora/time-ts/issues/274)) ([12b32dc](https://github.com/solidora/time-ts/commit/12b32dc56e7dcb7bd615491de52dc434a30d4977))


### Bug Fixes

* support Deno's npm performance object, which lacks getEntries before 2.4 ([#244](https://github.com/solidora/time-ts/issues/244)) ([ddabc1c](https://github.com/solidora/time-ts/commit/ddabc1cfd15eddba2f27e9e71b33818a49261eee))


### Performance Improvements

* **core:** create providers with addons faster ([f71fc08](https://github.com/solidora/time-ts/commit/f71fc089a05e6dba7e6eb154a7c6dfd63d46fced))


### Code Refactoring

* **core:** name builder types after the time provider and trim the exports ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** pick deterministic clocks by strategy and remove advance() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** remove unneeded exports and the deprecated number overloads ([#278](https://github.com/solidora/time-ts/issues/278)) ([f71fc08](https://github.com/solidora/time-ts/commit/f71fc089a05e6dba7e6eb154a7c6dfd63d46fced))

### Dependencies

* accept @solidora/time ^0.2.0 as peer dependency

### @solidora/time-addon-cron 0.2.0

### ⚠ BREAKING CHANGES

* **core:** a provider with withFixedTime() throws when a timer is scheduled, also through the cron, eta and compat addons. Use asManual() or withTimeSequence() for timers.
* **core:** ScheduledHandleKind and IDefaultCalendarScheme are no longer exported. DefaultCalendarScheme and CalendarSchemeFieldsHelper are no longer exported from @solidora/time/deterministic: import them from @solidora/time. convertToUtc() and convertToLocal() no longer take a plain number: pass EpochMilliseconds, from toInstant() for example.
* withFixedTime(), withInitialTime() and withMoveUntilTimersLimit() move into the callback passed to asArranged() or asManual(), and asArranged() needs a declared time (there is no implicit fixed clock at the Unix epoch).
* **core:** adapter packages no longer have a /deterministic entry; import adapter from the package root. The adapter and runtime base classes are removed; custom adapters are library objects for defineAdapter().
* **core:** advance() and IAdvanceOptions are removed; use moveBy() and IMoveSpec.
* **core:** createTimeProvider.for(adapter) is now createTimeProvider(adapter); custom addons implement IAddon/IDeterministicAddon.
* **core:** add .asNative() before the settings and create() of system providers, move deterministic withTimezone() after the mode, and call addon factories in use().
* **core:** I*RuntimeBuilder types are renamed to I*TimeProviderBuilder; ScheduledHandle is no longer exported.
* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast".
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* **addon-cron:** support TypeScript 5.2 ([#239](https://github.com/solidora/time-ts/issues/239)) ([4e4de50](https://github.com/solidora/time-ts/commit/4e4de50601da4395b808403a8b03ade362989b08))
* **core:** addons attach to a host and createTimeProvider(adapter) replaces .for() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** force the asNative() mode and take only called addons in use() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** make adapters plain date-library objects, one adapter per package ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** read arranged time sequences with @solidora/core ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** throw when a timer is scheduled on a fixed clock ([#277](https://github.com/solidora/time-ts/issues/277)) ([f71fc08](https://github.com/solidora/time-ts/commit/f71fc089a05e6dba7e6eb154a7c6dfd63d46fced))
* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))
* take arranged and manual inputs in callbacks passed to asArranged() and asManual() ([#274](https://github.com/solidora/time-ts/issues/274)) ([12b32dc](https://github.com/solidora/time-ts/commit/12b32dc56e7dcb7bd615491de52dc434a30d4977))


### Performance Improvements

* **core:** create providers with addons faster ([f71fc08](https://github.com/solidora/time-ts/commit/f71fc089a05e6dba7e6eb154a7c6dfd63d46fced))


### Code Refactoring

* **core:** name builder types after the time provider and trim the exports ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** pick deterministic clocks by strategy and remove advance() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** remove unneeded exports and the deprecated number overloads ([#278](https://github.com/solidora/time-ts/issues/278)) ([f71fc08](https://github.com/solidora/time-ts/commit/f71fc089a05e6dba7e6eb154a7c6dfd63d46fced))

### Dependencies

* accept @solidora/time ^0.2.0 as peer dependency

### @solidora/time-addon-eta 0.2.0

### ⚠ BREAKING CHANGES

* **core:** adapter packages no longer have a /deterministic entry; import adapter from the package root. The adapter and runtime base classes are removed; custom adapters are library objects for defineAdapter().
* **core:** advance() and IAdvanceOptions are removed; use moveBy() and IMoveSpec.
* **core:** createTimeProvider.for(adapter) is now createTimeProvider(adapter); custom addons implement IAddon/IDeterministicAddon.
* **core:** add .asNative() before the settings and create() of system providers, move deterministic withTimezone() after the mode, and call addon factories in use().
* **core:** I*RuntimeBuilder types are renamed to I*TimeProviderBuilder; ScheduledHandle is no longer exported.
* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast".
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* **core:** addons attach to a host and createTimeProvider(adapter) replaces .for() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** force the asNative() mode and take only called addons in use() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** make adapters plain date-library objects, one adapter per package ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** read arranged time sequences with @solidora/core ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))


### Code Refactoring

* **core:** name builder types after the time provider and trim the exports ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** pick deterministic clocks by strategy and remove advance() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))

### Dependencies

* accept @solidora/time ^0.2.0 as peer dependency

### @solidora/time-addon-idle 0.2.0

### ⚠ BREAKING CHANGES

* **core:** a provider with withFixedTime() throws when a timer is scheduled, also through the cron, eta and compat addons. Use asManual() or withTimeSequence() for timers.
* **core:** ScheduledHandleKind and IDefaultCalendarScheme are no longer exported. DefaultCalendarScheme and CalendarSchemeFieldsHelper are no longer exported from @solidora/time/deterministic: import them from @solidora/time. convertToUtc() and convertToLocal() no longer take a plain number: pass EpochMilliseconds, from toInstant() for example.
* withFixedTime(), withInitialTime() and withMoveUntilTimersLimit() move into the callback passed to asArranged() or asManual(), and asArranged() needs a declared time (there is no implicit fixed clock at the Unix epoch).
* **core:** adapter packages no longer have a /deterministic entry; import adapter from the package root. The adapter and runtime base classes are removed; custom adapters are library objects for defineAdapter().
* **core:** advance() and IAdvanceOptions are removed; use moveBy() and IMoveSpec.
* **core:** createTimeProvider.for(adapter) is now createTimeProvider(adapter); custom addons implement IAddon/IDeterministicAddon.
* **core:** add .asNative() before the settings and create() of system providers, move deterministic withTimezone() after the mode, and call addon factories in use().
* **core:** I*RuntimeBuilder types are renamed to I*TimeProviderBuilder; ScheduledHandle is no longer exported.
* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast".
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* **core:** addons attach to a host and createTimeProvider(adapter) replaces .for() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** force the asNative() mode and take only called addons in use() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** make adapters plain date-library objects, one adapter per package ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** read arranged time sequences with @solidora/core ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** throw when a timer is scheduled on a fixed clock ([#277](https://github.com/solidora/time-ts/issues/277)) ([f71fc08](https://github.com/solidora/time-ts/commit/f71fc089a05e6dba7e6eb154a7c6dfd63d46fced))
* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))
* take arranged and manual inputs in callbacks passed to asArranged() and asManual() ([#274](https://github.com/solidora/time-ts/issues/274)) ([12b32dc](https://github.com/solidora/time-ts/commit/12b32dc56e7dcb7bd615491de52dc434a30d4977))


### Performance Improvements

* **core:** create providers with addons faster ([f71fc08](https://github.com/solidora/time-ts/commit/f71fc089a05e6dba7e6eb154a7c6dfd63d46fced))


### Code Refactoring

* **core:** name builder types after the time provider and trim the exports ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** pick deterministic clocks by strategy and remove advance() ([9b86faa](https://github.com/solidora/time-ts/commit/9b86faa52f5b536a3d6c3bd8ee7377a2b44819fa))
* **core:** remove unneeded exports and the deprecated number overloads ([#278](https://github.com/solidora/time-ts/issues/278)) ([f71fc08](https://github.com/solidora/time-ts/commit/f71fc089a05e6dba7e6eb154a7c6dfd63d46fced))

### Dependencies

* accept @solidora/time ^0.2.0 as peer dependency

## 2026-12-07

### @solidora/time 0.1.0

### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

### @solidora/time-adapter-dayjs 0.1.0

### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

### @solidora/time-adapter-luxon 0.1.0

### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

### @solidora/time-adapter-moment 0.1.0

### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

### @solidora/time-adapter-moment-timezone 0.1.0

### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

### @solidora/time-adapter-native 0.1.0

### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

### @solidora/time-adapter-temporal 0.1.0

### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

### @solidora/time-addon-animation-frame 0.1.0

### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

### @solidora/time-addon-compat 0.1.0

### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

### @solidora/time-addon-cron 0.1.0

### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

### @solidora/time-addon-eta 0.1.0

### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

### @solidora/time-addon-idle 0.1.0

### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

## 2026-11-29

### @solidora/time 4.3.0

### Features

* **core,plugins:** add withTimePausedFromDepth to pause time inside callbacks ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))


### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))
* **core:** stop clock reads inside callbacks from catching up timers during a sleep move ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** stop nested timer drains from overflowing the stack ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))


### Performance Improvements

* **core:** bring back the coalesce default on the due drain ([ee6db6d](https://github.com/solidora/time-ts/commit/ee6db6d6345cb33b94a4ad5d4b97d017103f4c1a))
* **core:** declare DueEntry fields instead of initializing them ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** give the microtasks facade its own queue and drain ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** improvement of core performances and better benchmark logging ([#194](https://github.com/solidora/time-ts/issues/194)) ([decd19f](https://github.com/solidora/time-ts/commit/decd19f328f1a4fcd715e66a38b0f60ccf25e53f))
* **core:** sift re-armed entries top-down, popped roots bottom-up ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip non-due children when counting due timers ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip the drain call when nothing is due after scheduling ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))

### @solidora/time-adapter-dayjs 0.8.0

### Features

* **core,plugins:** add withTimePausedFromDepth to pause time inside callbacks ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))


### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))
* **core:** stop clock reads inside callbacks from catching up timers during a sleep move ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** stop nested timer drains from overflowing the stack ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **plugin-dayjs:** use named type imports in public types ([#207](https://github.com/solidora/time-ts/issues/207)) ([1856252](https://github.com/solidora/time-ts/commit/1856252dcb311db2a6e659ae281a701ebab218d1))


### Performance Improvements

* **core:** declare DueEntry fields instead of initializing them ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** give the microtasks facade its own queue and drain ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** sift re-armed entries top-down, popped roots bottom-up ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip non-due children when counting due timers ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip the drain call when nothing is due after scheduling ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))

### @solidora/time-adapter-luxon 0.9.0

### Features

* **core,plugins:** add withTimePausedFromDepth to pause time inside callbacks ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))


### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))
* **core:** stop clock reads inside callbacks from catching up timers during a sleep move ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** stop nested timer drains from overflowing the stack ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))


### Performance Improvements

* **core:** declare DueEntry fields instead of initializing them ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** give the microtasks facade its own queue and drain ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** sift re-armed entries top-down, popped roots bottom-up ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip non-due children when counting due timers ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip the drain call when nothing is due after scheduling ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))

### @solidora/time-adapter-moment 0.8.0

### Features

* **core,plugins:** add withTimePausedFromDepth to pause time inside callbacks ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))


### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))
* **core:** stop clock reads inside callbacks from catching up timers during a sleep move ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** stop nested timer drains from overflowing the stack ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **plugin-moment, plugin-moment-timezone:** named type imports in public types ([#206](https://github.com/solidora/time-ts/issues/206)) ([0538016](https://github.com/solidora/time-ts/commit/0538016c739cdec6e292d0cf2541324eeea8a189))


### Performance Improvements

* **core:** declare DueEntry fields instead of initializing them ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** give the microtasks facade its own queue and drain ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** sift re-armed entries top-down, popped roots bottom-up ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip non-due children when counting due timers ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip the drain call when nothing is due after scheduling ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))

### @solidora/time-adapter-moment-timezone 0.7.0

### Features

* **core,plugins:** add withTimePausedFromDepth to pause time inside callbacks ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))


### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))
* **core:** stop clock reads inside callbacks from catching up timers during a sleep move ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** stop nested timer drains from overflowing the stack ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **plugin-moment, plugin-moment-timezone:** named type imports in public types ([#206](https://github.com/solidora/time-ts/issues/206)) ([0538016](https://github.com/solidora/time-ts/commit/0538016c739cdec6e292d0cf2541324eeea8a189))


### Performance Improvements

* **core:** declare DueEntry fields instead of initializing them ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** give the microtasks facade its own queue and drain ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** sift re-armed entries top-down, popped roots bottom-up ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip non-due children when counting due timers ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip the drain call when nothing is due after scheduling ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))

### @solidora/time-adapter-native 0.8.0

### Features

* **core,plugins:** add withTimePausedFromDepth to pause time inside callbacks ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))


### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))
* **core:** stop clock reads inside callbacks from catching up timers during a sleep move ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** stop nested timer drains from overflowing the stack ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))


### Performance Improvements

* **core:** declare DueEntry fields instead of initializing them ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** give the microtasks facade its own queue and drain ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** sift re-armed entries top-down, popped roots bottom-up ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip non-due children when counting due timers ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip the drain call when nothing is due after scheduling ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))

### @solidora/time-adapter-temporal 0.8.0

### Features

* **core,plugins:** add withTimePausedFromDepth to pause time inside callbacks ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))


### Bug Fixes

* **core:** stop clock reads inside callbacks from catching up timers during a sleep move ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** stop nested timer drains from overflowing the stack ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **plugin-temporal:** add minimum requirements and update usage exemple ([#205](https://github.com/solidora/time-ts/issues/205)) ([a9f532e](https://github.com/solidora/time-ts/commit/a9f532e1e672468fb640278b84d47a597a49ae3e))


### Performance Improvements

* **core:** declare DueEntry fields instead of initializing them ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** give the microtasks facade its own queue and drain ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** sift re-armed entries top-down, popped roots bottom-up ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip non-due children when counting due timers ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))
* **core:** skip the drain call when nothing is due after scheduling ([e4a8ac5](https://github.com/solidora/time-ts/commit/e4a8ac5f4e62df098f67d6f4f68203222613cea9))

### @solidora/time-addon-animation-frame 0.6.2

### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))

### @solidora/time-addon-compat 0.3.4

### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))

### @solidora/time-addon-cron 0.6.1

### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))

### @solidora/time-addon-eta 0.5.1

### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))

### @solidora/time-addon-idle 0.3.2

### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))

## 2026-11-16

### @solidora/time 4.2.0

### Features

* **crap-score:** introduce code quality crap score threshold ([#191](https://github.com/solidora/time-ts/issues/191)) ([9ac078a](https://github.com/solidora/time-ts/commit/9ac078aa1178344d007299b27a5b2244112d834e))

### @solidora/time-adapter-luxon 0.8.0

### Features

* **crap-score:** introduce code quality crap score threshold ([#191](https://github.com/solidora/time-ts/issues/191)) ([9ac078a](https://github.com/solidora/time-ts/commit/9ac078aa1178344d007299b27a5b2244112d834e))

### @solidora/time-addon-cron 0.6.0

### Features

* **crap-score:** introduce code quality crap score threshold ([#191](https://github.com/solidora/time-ts/issues/191)) ([9ac078a](https://github.com/solidora/time-ts/commit/9ac078aa1178344d007299b27a5b2244112d834e))

## 2026-10-29

### @solidora/time 4.1.1

### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

### @solidora/time-adapter-dayjs 0.7.1

### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

### @solidora/time-adapter-luxon 0.7.1

### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

### @solidora/time-adapter-moment 0.7.1

### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

### @solidora/time-adapter-moment-timezone 0.6.1

### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

### @solidora/time-adapter-native 0.7.1

### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

### @solidora/time-adapter-temporal 0.7.1

### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

### @solidora/time-addon-animation-frame 0.6.1

### Bug Fixes

* **addon-idle,addon-animation-frame:** type With*Api from /deterministic as deterministic ([3123515](https://github.com/solidora/time-ts/commit/31235158d8e0a36fe858745c17972eb39b271ba4)), closes [#184](https://github.com/solidora/time-ts/issues/184)


### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

### @solidora/time-addon-compat 0.3.3

### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

### @solidora/time-addon-idle 0.3.1

### Bug Fixes

* **addon-idle,addon-animation-frame:** type With*Api from /deterministic as deterministic ([3123515](https://github.com/solidora/time-ts/commit/31235158d8e0a36fe858745c17972eb39b271ba4)), closes [#184](https://github.com/solidora/time-ts/issues/184)


### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

## 2026-09-28

### @solidora/time 4.1.0

### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))

### @solidora/time-adapter-dayjs 0.7.0

### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))


### Bug Fixes

* require core 4.1.0 where the clock move APIs are used ([b46c315](https://github.com/solidora/time-ts/commit/b46c315557b1ce514063e446d744be33903e93d2))

### @solidora/time-adapter-luxon 0.7.0

### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))


### Bug Fixes

* require core 4.1.0 where the clock move APIs are used ([b46c315](https://github.com/solidora/time-ts/commit/b46c315557b1ce514063e446d744be33903e93d2))

### @solidora/time-adapter-moment 0.7.0

### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))


### Bug Fixes

* require core 4.1.0 where the clock move APIs are used ([b46c315](https://github.com/solidora/time-ts/commit/b46c315557b1ce514063e446d744be33903e93d2))

### @solidora/time-adapter-moment-timezone 0.6.0

### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))


### Bug Fixes

* require core 4.1.0 where the clock move APIs are used ([b46c315](https://github.com/solidora/time-ts/commit/b46c315557b1ce514063e446d744be33903e93d2))

### @solidora/time-adapter-native 0.7.0

### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))


### Bug Fixes

* require core 4.1.0 where the clock move APIs are used ([b46c315](https://github.com/solidora/time-ts/commit/b46c315557b1ce514063e446d744be33903e93d2))

### @solidora/time-adapter-temporal 0.7.0

### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))


### Bug Fixes

* require core 4.1.0 where the clock move APIs are used ([b46c315](https://github.com/solidora/time-ts/commit/b46c315557b1ce514063e446d744be33903e93d2))

### @solidora/time-addon-animation-frame 0.6.0

### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))


### Bug Fixes

* **addon-compat:** match the native call shapes on compat ([8e20837](https://github.com/solidora/time-ts/commit/8e2083733a8f6f7cfe56c6249bbd15098b675366)), closes [#183](https://github.com/solidora/time-ts/issues/183)
* require core 4.1.0 where the clock move APIs are used ([b46c315](https://github.com/solidora/time-ts/commit/b46c315557b1ce514063e446d744be33903e93d2))

### @solidora/time-addon-compat 0.3.2

### Bug Fixes

* **addon-compat:** match the native call shapes on compat ([8e20837](https://github.com/solidora/time-ts/commit/8e2083733a8f6f7cfe56c6249bbd15098b675366)), closes [#183](https://github.com/solidora/time-ts/issues/183)

### @solidora/time-addon-cron 0.5.0

### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))

### @solidora/time-addon-eta 0.5.0

### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))

### @solidora/time-addon-idle 0.3.0

### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))


### Bug Fixes

* **addon-compat:** match the native call shapes on compat ([8e20837](https://github.com/solidora/time-ts/commit/8e2083733a8f6f7cfe56c6249bbd15098b675366)), closes [#183](https://github.com/solidora/time-ts/issues/183)
* require core 4.1.0 where the clock move APIs are used ([b46c315](https://github.com/solidora/time-ts/commit/b46c315557b1ce514063e446d744be33903e93d2))

## 2026-09-26

### @solidora/time 4.0.1

### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

### @solidora/time-adapter-dayjs 0.6.1

### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

### @solidora/time-adapter-luxon 0.6.1

### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

### @solidora/time-adapter-moment 0.6.1

### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

### @solidora/time-adapter-moment-timezone 0.5.1

### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

### @solidora/time-adapter-native 0.6.1

### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

### @solidora/time-adapter-temporal 0.6.1

### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

### @solidora/time-addon-animation-frame 0.5.1

### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

### @solidora/time-addon-compat 0.3.1

### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

### @solidora/time-addon-cron 0.4.1

### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

### @solidora/time-addon-eta 0.4.1

### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

### @solidora/time-addon-idle 0.2.1

### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

## 2026-09-24

### @solidora/time 4.0.0

### ⚠ BREAKING CHANGES

* move performance to timings and monotonic clock ([#174](https://github.com/solidora/time-ts/issues/174))

### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))
* stabilize final API and remove unstable API disclaimer ([f42cc8b](https://github.com/solidora/time-ts/commit/f42cc8bf4b88666386259aaed5f99ce0a0be1d9d))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))


### Code Refactoring

* move performance to timings and monotonic clock ([#174](https://github.com/solidora/time-ts/issues/174)) ([04fc567](https://github.com/solidora/time-ts/commit/04fc567f6584be028aa60a806e272730f4097560))

### @solidora/time-adapter-dayjs 0.6.0

### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))
* widen the date-library peer ranges to the oldest versions that pass ([51afc4e](https://github.com/solidora/time-ts/commit/51afc4ea32671b767b27d8f734952f61c828770b))

### @solidora/time-adapter-luxon 0.6.0

### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* **plugin-luxon:** accept a DateTime from another copy of luxon ([c97b5f5](https://github.com/solidora/time-ts/commit/c97b5f521838fc5126c0eb8edb86fc0acc29234c))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))
* widen the date-library peer ranges to the oldest versions that pass ([51afc4e](https://github.com/solidora/time-ts/commit/51afc4ea32671b767b27d8f734952f61c828770b))

### @solidora/time-adapter-moment 0.6.0

### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))
* widen the date-library peer ranges to the oldest versions that pass ([51afc4e](https://github.com/solidora/time-ts/commit/51afc4ea32671b767b27d8f734952f61c828770b))

### @solidora/time-adapter-moment-timezone 0.5.0

### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))
* widen the date-library peer ranges to the oldest versions that pass ([51afc4e](https://github.com/solidora/time-ts/commit/51afc4ea32671b767b27d8f734952f61c828770b))

### @solidora/time-adapter-native 0.6.0

### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))

### @solidora/time-adapter-temporal 0.6.0

### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))

### @solidora/time-addon-animation-frame 0.5.0

### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))

### @solidora/time-addon-compat 0.3.0

### ⚠ BREAKING CHANGES

* move performance to timings and monotonic clock ([#174](https://github.com/solidora/time-ts/issues/174))

### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))


### Code Refactoring

* move performance to timings and monotonic clock ([#174](https://github.com/solidora/time-ts/issues/174)) ([04fc567](https://github.com/solidora/time-ts/commit/04fc567f6584be028aa60a806e272730f4097560))

### @solidora/time-addon-cron 0.4.0

### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))

### @solidora/time-addon-eta 0.4.0

### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))

### @solidora/time-addon-idle 0.2.0

### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))

## 2026-09-22

### @solidora/time 3.0.1

### Bug Fixes

* **core:** throw on a disposed runtime ([cd8311e](https://github.com/solidora/time-ts/commit/cd8311e018a058a18e678b1360bc03383ef6c712))
* correct the misspellings in the timer types, docs and test names ([dd42256](https://github.com/solidora/time-ts/commit/dd42256094c9478a439237cfb0cd9b93c9b60a3d))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

### @solidora/time-adapter-dayjs 0.5.2

### Bug Fixes

* correct the npm keywords and the moment-timezone description ([1befcbe](https://github.com/solidora/time-ts/commit/1befcbec2e65577f819bdf4af761be0129b9c2fc))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* point every package's readme badges at its own package ([fddacae](https://github.com/solidora/time-ts/commit/fddacae809f6f6d973327be72e96f92a52bd7e23))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

### @solidora/time-adapter-luxon 0.5.2

### Bug Fixes

* correct the npm keywords and the moment-timezone description ([1befcbe](https://github.com/solidora/time-ts/commit/1befcbec2e65577f819bdf4af761be0129b9c2fc))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* point every package's readme badges at its own package ([fddacae](https://github.com/solidora/time-ts/commit/fddacae809f6f6d973327be72e96f92a52bd7e23))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

### @solidora/time-adapter-moment 0.5.2

### Bug Fixes

* correct the npm keywords and the moment-timezone description ([1befcbe](https://github.com/solidora/time-ts/commit/1befcbec2e65577f819bdf4af761be0129b9c2fc))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* point every package's readme badges at its own package ([fddacae](https://github.com/solidora/time-ts/commit/fddacae809f6f6d973327be72e96f92a52bd7e23))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

### @solidora/time-adapter-moment-timezone 0.4.2

### Bug Fixes

* correct the npm keywords and the moment-timezone description ([1befcbe](https://github.com/solidora/time-ts/commit/1befcbec2e65577f819bdf4af761be0129b9c2fc))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* point every package's readme badges at its own package ([fddacae](https://github.com/solidora/time-ts/commit/fddacae809f6f6d973327be72e96f92a52bd7e23))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

### @solidora/time-adapter-native 0.5.2

### Bug Fixes

* correct the npm keywords and the moment-timezone description ([1befcbe](https://github.com/solidora/time-ts/commit/1befcbec2e65577f819bdf4af761be0129b9c2fc))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* point every package's readme badges at its own package ([fddacae](https://github.com/solidora/time-ts/commit/fddacae809f6f6d973327be72e96f92a52bd7e23))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

### @solidora/time-adapter-temporal 0.5.2

### Bug Fixes

* correct the npm keywords and the moment-timezone description ([1befcbe](https://github.com/solidora/time-ts/commit/1befcbec2e65577f819bdf4af761be0129b9c2fc))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* point every package's readme badges at its own package ([fddacae](https://github.com/solidora/time-ts/commit/fddacae809f6f6d973327be72e96f92a52bd7e23))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

### @solidora/time-addon-animation-frame 0.4.1

### Bug Fixes

* **core:** throw on a disposed runtime ([cd8311e](https://github.com/solidora/time-ts/commit/cd8311e018a058a18e678b1360bc03383ef6c712))
* correct the npm keywords and the moment-timezone description ([1befcbe](https://github.com/solidora/time-ts/commit/1befcbec2e65577f819bdf4af761be0129b9c2fc))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

### @solidora/time-addon-compat 0.2.1

### Bug Fixes

* correct the npm keywords and the moment-timezone description ([1befcbe](https://github.com/solidora/time-ts/commit/1befcbec2e65577f819bdf4af761be0129b9c2fc))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* point every package's readme badges at its own package ([fddacae](https://github.com/solidora/time-ts/commit/fddacae809f6f6d973327be72e96f92a52bd7e23))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

### @solidora/time-addon-cron 0.3.1

### Bug Fixes

* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

### @solidora/time-addon-eta 0.3.1

### Bug Fixes

* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

### @solidora/time-addon-idle 0.1.1

### Bug Fixes

* **core:** throw on a disposed runtime ([cd8311e](https://github.com/solidora/time-ts/commit/cd8311e018a058a18e678b1360bc03383ef6c712))
* correct the npm keywords and the moment-timezone description ([1befcbe](https://github.com/solidora/time-ts/commit/1befcbec2e65577f819bdf4af761be0129b9c2fc))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

## 2026-09-20

### @solidora/time 3.0.0

### ⚠ BREAKING CHANGES

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170))

### Features

* idle callbacks ([#165](https://github.com/solidora/time-ts/issues/165)) ([f50df4f](https://github.com/solidora/time-ts/commit/f50df4f8cb52370d14e5bc11ea35e1f96131e87e))
* microtasks ([#163](https://github.com/solidora/time-ts/issues/163)) ([608db55](https://github.com/solidora/time-ts/commit/608db5535375610b3754b10618fde4643b0ca6be))


### Bug Fixes

* **addon-idle:** register the package for release and document it ([787d41a](https://github.com/solidora/time-ts/commit/787d41a329e97fc83be09471b1403a54fd6155d6))
* bind an addon-builder's chain methods to the chain that used it ([ef5f7d4](https://github.com/solidora/time-ts/commit/ef5f7d47e016f9564f29cf6ca06c43064619e604))
* **core:** arm system timers longer than the native 32-bit limit in chunks ([0e043d4](https://github.com/solidora/time-ts/commit/0e043d47b11126b0870a21d7aaaf0cee2f20bbc0))


### Code Refactoring

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170)) ([2c62f61](https://github.com/solidora/time-ts/commit/2c62f61a27c298513ce201f4875c90b42691f642))

### @solidora/time-adapter-dayjs 0.5.1

### Bug Fixes

* require @time-provider/core ^2.0.0 in plugin and addon peer ranges ([94e07e7](https://github.com/solidora/time-ts/commit/94e07e7c3ebf003244ed34181a4a565ad0f67043))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))

### @solidora/time-adapter-luxon 0.5.1

### Bug Fixes

* require @time-provider/core ^2.0.0 in plugin and addon peer ranges ([94e07e7](https://github.com/solidora/time-ts/commit/94e07e7c3ebf003244ed34181a4a565ad0f67043))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))

### @solidora/time-adapter-moment 0.5.1

### Bug Fixes

* require @time-provider/core ^2.0.0 in plugin and addon peer ranges ([94e07e7](https://github.com/solidora/time-ts/commit/94e07e7c3ebf003244ed34181a4a565ad0f67043))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))

### @solidora/time-adapter-moment-timezone 0.4.1

### Bug Fixes

* require @time-provider/core ^2.0.0 in plugin and addon peer ranges ([94e07e7](https://github.com/solidora/time-ts/commit/94e07e7c3ebf003244ed34181a4a565ad0f67043))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))

### @solidora/time-adapter-native 0.5.1

### Bug Fixes

* require @time-provider/core ^2.0.0 in plugin and addon peer ranges ([94e07e7](https://github.com/solidora/time-ts/commit/94e07e7c3ebf003244ed34181a4a565ad0f67043))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))

### @solidora/time-adapter-temporal 0.5.1

### Bug Fixes

* require @time-provider/core ^2.0.0 in plugin and addon peer ranges ([94e07e7](https://github.com/solidora/time-ts/commit/94e07e7c3ebf003244ed34181a4a565ad0f67043))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))

### @solidora/time-addon-animation-frame 0.4.0

### ⚠ BREAKING CHANGES

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170))

### Features

* idle callbacks ([#165](https://github.com/solidora/time-ts/issues/165)) ([f50df4f](https://github.com/solidora/time-ts/commit/f50df4f8cb52370d14e5bc11ea35e1f96131e87e))


### Bug Fixes

* bind an addon-builder's chain methods to the chain that used it ([ef5f7d4](https://github.com/solidora/time-ts/commit/ef5f7d47e016f9564f29cf6ca06c43064619e604))
* require @time-provider/core ^2.0.0 in plugin and addon peer ranges ([94e07e7](https://github.com/solidora/time-ts/commit/94e07e7c3ebf003244ed34181a4a565ad0f67043))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))


### Code Refactoring

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170)) ([2c62f61](https://github.com/solidora/time-ts/commit/2c62f61a27c298513ce201f4875c90b42691f642))

### @solidora/time-addon-compat 0.2.0

### ⚠ BREAKING CHANGES

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170))

### Features

* idle callbacks ([#165](https://github.com/solidora/time-ts/issues/165)) ([f50df4f](https://github.com/solidora/time-ts/commit/f50df4f8cb52370d14e5bc11ea35e1f96131e87e))


### Bug Fixes

* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))


### Code Refactoring

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170)) ([2c62f61](https://github.com/solidora/time-ts/commit/2c62f61a27c298513ce201f4875c90b42691f642))

### @solidora/time-addon-cron 0.3.0

### ⚠ BREAKING CHANGES

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170))

### Features

* idle callbacks ([#165](https://github.com/solidora/time-ts/issues/165)) ([f50df4f](https://github.com/solidora/time-ts/commit/f50df4f8cb52370d14e5bc11ea35e1f96131e87e))


### Bug Fixes

* require @time-provider/core ^2.0.0 in plugin and addon peer ranges ([94e07e7](https://github.com/solidora/time-ts/commit/94e07e7c3ebf003244ed34181a4a565ad0f67043))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))


### Code Refactoring

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170)) ([2c62f61](https://github.com/solidora/time-ts/commit/2c62f61a27c298513ce201f4875c90b42691f642))

### @solidora/time-addon-eta 0.3.0

### ⚠ BREAKING CHANGES

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170))

### Features

* idle callbacks ([#165](https://github.com/solidora/time-ts/issues/165)) ([f50df4f](https://github.com/solidora/time-ts/commit/f50df4f8cb52370d14e5bc11ea35e1f96131e87e))


### Bug Fixes

* require @time-provider/core ^2.0.0 in plugin and addon peer ranges ([94e07e7](https://github.com/solidora/time-ts/commit/94e07e7c3ebf003244ed34181a4a565ad0f67043))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))


### Code Refactoring

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170)) ([2c62f61](https://github.com/solidora/time-ts/commit/2c62f61a27c298513ce201f4875c90b42691f642))

### @solidora/time-addon-idle 0.1.0

### ⚠ BREAKING CHANGES

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170))

### Features

* idle callbacks ([#165](https://github.com/solidora/time-ts/issues/165)) ([f50df4f](https://github.com/solidora/time-ts/commit/f50df4f8cb52370d14e5bc11ea35e1f96131e87e))


### Bug Fixes

* **addon-idle:** register the package for release and document it ([787d41a](https://github.com/solidora/time-ts/commit/787d41a329e97fc83be09471b1403a54fd6155d6))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))


### Code Refactoring

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170)) ([2c62f61](https://github.com/solidora/time-ts/commit/2c62f61a27c298513ce201f4875c90b42691f642))

## 2026-09-14

### @solidora/time 2.0.0

### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* makes runtimes, timer handles and addons disposable or abortable ([#152](https://github.com/solidora/time-ts/issues/152)) ([2ead7d7](https://github.com/solidora/time-ts/commit/2ead7d74e4abbf8504b12990b20663b413c752c2))
* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))


### Bug Fixes

* **core:** issue [#144](https://github.com/solidora/time-ts/issues/144) ([#145](https://github.com/solidora/time-ts/issues/145)) ([b1f9b0e](https://github.com/solidora/time-ts/commit/b1f9b0e4ff12ae0b156d9672fb4a3ad7932dcdfe))
* **core:** issue[#147](https://github.com/solidora/time-ts/issues/147) ([#149](https://github.com/solidora/time-ts/issues/149)) ([47a2c0a](https://github.com/solidora/time-ts/commit/47a2c0a260f35a879dde3185a7f6daa2ded96512))
* **playground:** timer handles cancellation ([#154](https://github.com/solidora/time-ts/issues/154)) ([7041336](https://github.com/solidora/time-ts/commit/70413369c5127cef27a8dd845fd24005e697a66e))


### Performance Improvements

* restore part of previous performances ([#162](https://github.com/solidora/time-ts/issues/162)) ([3a96c37](https://github.com/solidora/time-ts/commit/3a96c375fab84e73b58e94466b46a74891820d43))

### @solidora/time-adapter-dayjs 0.5.0

### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))

### @solidora/time-adapter-luxon 0.5.0

### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))

### @solidora/time-adapter-moment 0.5.0

### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))

### @solidora/time-adapter-moment-timezone 0.4.0

### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))

### @solidora/time-adapter-native 0.5.0

### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))


### Bug Fixes

* **core:** issue [#144](https://github.com/solidora/time-ts/issues/144) ([#145](https://github.com/solidora/time-ts/issues/145)) ([b1f9b0e](https://github.com/solidora/time-ts/commit/b1f9b0e4ff12ae0b156d9672fb4a3ad7932dcdfe))

### @solidora/time-adapter-temporal 0.5.0

### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))

### @solidora/time-addon-animation-frame 0.3.0

### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* makes runtimes, timer handles and addons disposable or abortable ([#152](https://github.com/solidora/time-ts/issues/152)) ([2ead7d7](https://github.com/solidora/time-ts/commit/2ead7d74e4abbf8504b12990b20663b413c752c2))
* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))


### Bug Fixes

* **core:** issue[#147](https://github.com/solidora/time-ts/issues/147) ([#149](https://github.com/solidora/time-ts/issues/149)) ([47a2c0a](https://github.com/solidora/time-ts/commit/47a2c0a260f35a879dde3185a7f6daa2ded96512))

### @solidora/time-addon-compat 0.1.0

### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* makes runtimes, timer handles and addons disposable or abortable ([#152](https://github.com/solidora/time-ts/issues/152)) ([2ead7d7](https://github.com/solidora/time-ts/commit/2ead7d74e4abbf8504b12990b20663b413c752c2))
* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))

### @solidora/time-addon-cron 0.2.0

### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* makes runtimes, timer handles and addons disposable or abortable ([#152](https://github.com/solidora/time-ts/issues/152)) ([2ead7d7](https://github.com/solidora/time-ts/commit/2ead7d74e4abbf8504b12990b20663b413c752c2))
* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))

### @solidora/time-addon-eta 0.2.0

### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* makes runtimes, timer handles and addons disposable or abortable ([#152](https://github.com/solidora/time-ts/issues/152)) ([2ead7d7](https://github.com/solidora/time-ts/commit/2ead7d74e4abbf8504b12990b20663b413c752c2))
* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))

## 2026-08-10

### @solidora/time 1.4.0

### Features

* add setRecurring / clearRecurring to IScheduler ([#133](https://github.com/solidora/time-ts/issues/133)) ([564edb8](https://github.com/solidora/time-ts/commit/564edb8a2cf29c161fa4749f60ba3e827779b63a))
* **addon-cron:** add cron scheduling addon ([#139](https://github.com/solidora/time-ts/issues/139)) ([7abca3b](https://github.com/solidora/time-ts/commit/7abca3b9d00ce15c7d4258aecfb4bdca586a6895))
* **core:** export the manual Time-Provider types and addon facade shapes ([30a6290](https://github.com/solidora/time-ts/commit/30a629093e6b280806afb20ba6e472103a09378d))


### Bug Fixes

* **core:** align uncaught timer callback exceptions with the environment ([#135](https://github.com/solidora/time-ts/issues/135)) ([#136](https://github.com/solidora/time-ts/issues/136)) ([167fabf](https://github.com/solidora/time-ts/commit/167fabff7a0211f80b03e26c902dfe57794bf406))
* **core:** guard addon composition against property collisions, fixes [#129](https://github.com/solidora/time-ts/issues/129) ([#130](https://github.com/solidora/time-ts/issues/130)) ([09cd3fc](https://github.com/solidora/time-ts/commit/09cd3fcaacbb37e21df21984aea13940a783aef3))
* **core:** prevent bare addons members from colliding ([#137](https://github.com/solidora/time-ts/issues/137)) ([#138](https://github.com/solidora/time-ts/issues/138)) ([0c87637](https://github.com/solidora/time-ts/commit/0c87637f78318eba02c22398f7318a2c0c2ca05a))
* **core:** prevent deterministic scheduler from throwing when clearing undefined or null handles ([#121](https://github.com/solidora/time-ts/issues/121)) ([63ca6e0](https://github.com/solidora/time-ts/commit/63ca6e0c3ca7d3344e796870ffab393a047316bd)), closes [#120](https://github.com/solidora/time-ts/issues/120)


### Performance Improvements

* **runtime:** optimize deterministic runtime, minor-fix system runtime ([#134](https://github.com/solidora/time-ts/issues/134)) ([eec5987](https://github.com/solidora/time-ts/commit/eec5987b89e6727b3ac3b9015ab18fc425ae0c57))

### @solidora/time-adapter-dayjs 0.4.1

### Bug Fixes

* **plugin-dayjs:** [#125](https://github.com/solidora/time-ts/issues/125) ([#126](https://github.com/solidora/time-ts/issues/126)) ([c2badf5](https://github.com/solidora/time-ts/commit/c2badf5bed9c80c3137810b0bbed5a49905d8543))
* **plugins:** bump peered dependencies to core to its next version ([b5cc641](https://github.com/solidora/time-ts/commit/b5cc641901d0b9a8d7660b849d1026dd23991a87))
* **release:** use real semver versioning instead of always-bump-minor ([#131](https://github.com/solidora/time-ts/issues/131)) ([5130ec8](https://github.com/solidora/time-ts/commit/5130ec886909502640a428cabd08da4effd82f0c))

### @solidora/time-adapter-luxon 0.4.1

### Bug Fixes

* **plugin-luxon:** [#127](https://github.com/solidora/time-ts/issues/127) ([#128](https://github.com/solidora/time-ts/issues/128)) ([34d7b66](https://github.com/solidora/time-ts/commit/34d7b6686fbafa8e2cb2f29007ef565ec9b66343))
* **plugins:** bump peered dependencies to core to its next version ([b5cc641](https://github.com/solidora/time-ts/commit/b5cc641901d0b9a8d7660b849d1026dd23991a87))
* **release:** use real semver versioning instead of always-bump-minor ([#131](https://github.com/solidora/time-ts/issues/131)) ([5130ec8](https://github.com/solidora/time-ts/commit/5130ec886909502640a428cabd08da4effd82f0c))

### @solidora/time-adapter-moment 0.4.1

### Bug Fixes

* **plugin-moment-timezone:** remove redundant clone() in advanceMinutes ([7bb103d](https://github.com/solidora/time-ts/commit/7bb103da0d7785bdded5db707848921d9a8cc72f))
* **plugins:** bump peered dependencies to core to its next version ([b5cc641](https://github.com/solidora/time-ts/commit/b5cc641901d0b9a8d7660b849d1026dd23991a87))
* **release:** use real semver versioning instead of always-bump-minor ([#131](https://github.com/solidora/time-ts/issues/131)) ([5130ec8](https://github.com/solidora/time-ts/commit/5130ec886909502640a428cabd08da4effd82f0c))

### @solidora/time-adapter-moment-timezone 0.3.0

### Features

* **addon-cron:** add cron scheduling addon ([#139](https://github.com/solidora/time-ts/issues/139)) ([7abca3b](https://github.com/solidora/time-ts/commit/7abca3b9d00ce15c7d4258aecfb4bdca586a6895))


### Bug Fixes

* **plugin-moment-timezone:** remove redundant clone() in advanceMinutes ([7bb103d](https://github.com/solidora/time-ts/commit/7bb103da0d7785bdded5db707848921d9a8cc72f))
* **plugins:** bump peered dependencies to core to its next version ([b5cc641](https://github.com/solidora/time-ts/commit/b5cc641901d0b9a8d7660b849d1026dd23991a87))
* **release:** use real semver versioning instead of always-bump-minor ([#131](https://github.com/solidora/time-ts/issues/131)) ([5130ec8](https://github.com/solidora/time-ts/commit/5130ec886909502640a428cabd08da4effd82f0c))

### @solidora/time-adapter-native 0.4.1

### Bug Fixes

* **plugin-native-date:** issue [#122](https://github.com/solidora/time-ts/issues/122) ([#124](https://github.com/solidora/time-ts/issues/124)) ([67f899b](https://github.com/solidora/time-ts/commit/67f899b7bb422a496f8d5b6fb3911047cc60ab4b))
* **plugins:** bump peered dependencies to core to its next version ([b5cc641](https://github.com/solidora/time-ts/commit/b5cc641901d0b9a8d7660b849d1026dd23991a87))
* **release:** use real semver versioning instead of always-bump-minor ([#131](https://github.com/solidora/time-ts/issues/131)) ([5130ec8](https://github.com/solidora/time-ts/commit/5130ec886909502640a428cabd08da4effd82f0c))

### @solidora/time-adapter-temporal 0.4.1

### Bug Fixes

* **plugins:** bump peered dependencies to core to its next version ([b5cc641](https://github.com/solidora/time-ts/commit/b5cc641901d0b9a8d7660b849d1026dd23991a87))
* **release:** use real semver versioning instead of always-bump-minor ([#131](https://github.com/solidora/time-ts/issues/131)) ([5130ec8](https://github.com/solidora/time-ts/commit/5130ec886909502640a428cabd08da4effd82f0c))

### @solidora/time-addon-animation-frame 0.2.0

### Features

* add setRecurring / clearRecurring to IScheduler ([#133](https://github.com/solidora/time-ts/issues/133)) ([564edb8](https://github.com/solidora/time-ts/commit/564edb8a2cf29c161fa4749f60ba3e827779b63a))
* **core:** export the manual Time-Provider types and addon facade shapes ([30a6290](https://github.com/solidora/time-ts/commit/30a629093e6b280806afb20ba6e472103a09378d))


### Bug Fixes

* **plugins:** bump peered dependencies to core to its next version ([b5cc641](https://github.com/solidora/time-ts/commit/b5cc641901d0b9a8d7660b849d1026dd23991a87))
* **release:** use real semver versioning instead of always-bump-minor ([#131](https://github.com/solidora/time-ts/issues/131)) ([5130ec8](https://github.com/solidora/time-ts/commit/5130ec886909502640a428cabd08da4effd82f0c))

### @solidora/time-addon-cron 0.1.0

### Features

* **addon-cron:** add cron scheduling addon ([#139](https://github.com/solidora/time-ts/issues/139)) ([7abca3b](https://github.com/solidora/time-ts/commit/7abca3b9d00ce15c7d4258aecfb4bdca586a6895))
* **core:** export the manual Time-Provider types and addon facade shapes ([30a6290](https://github.com/solidora/time-ts/commit/30a629093e6b280806afb20ba6e472103a09378d))

### @solidora/time-addon-eta 0.1.0

### Features

* **addon-eta:** add eta addon ([#140](https://github.com/solidora/time-ts/issues/140)) ([78967c2](https://github.com/solidora/time-ts/commit/78967c20a76eb811f327d6517e551738cad4b375))
* **core:** export the manual Time-Provider types and addon facade shapes ([30a6290](https://github.com/solidora/time-ts/commit/30a629093e6b280806afb20ba6e472103a09378d))

## 2026-08-01

### @solidora/time 1.3.0

### Features

* animation-frame api addon ([#109](https://github.com/solidora/time-ts/issues/109)) ([efd5327](https://github.com/solidora/time-ts/commit/efd53279daff2b2144430fc6b532942ee5a32ed6))
* performance api ([#108](https://github.com/solidora/time-ts/issues/108)) ([cde88b7](https://github.com/solidora/time-ts/commit/cde88b7147813df1a8d450e55125b60326392549))


### Performance Improvements

* **deterministic runtime:** performances improvement ([#110](https://github.com/solidora/time-ts/issues/110)) ([f5e84b3](https://github.com/solidora/time-ts/commit/f5e84b384863fc31347fc8b94040bb1b2453a71e))

### @solidora/time-adapter-dayjs 0.4.0

### Features

* performance api ([#108](https://github.com/solidora/time-ts/issues/108)) ([cde88b7](https://github.com/solidora/time-ts/commit/cde88b7147813df1a8d450e55125b60326392549))

### @solidora/time-adapter-luxon 0.4.0

### Features

* performance api ([#108](https://github.com/solidora/time-ts/issues/108)) ([cde88b7](https://github.com/solidora/time-ts/commit/cde88b7147813df1a8d450e55125b60326392549))

### @solidora/time-adapter-moment 0.4.0

### Features

* performance api ([#108](https://github.com/solidora/time-ts/issues/108)) ([cde88b7](https://github.com/solidora/time-ts/commit/cde88b7147813df1a8d450e55125b60326392549))

### @solidora/time-adapter-moment-timezone 0.2.0

### Features

* performance api ([#108](https://github.com/solidora/time-ts/issues/108)) ([cde88b7](https://github.com/solidora/time-ts/commit/cde88b7147813df1a8d450e55125b60326392549))

### @solidora/time-adapter-native 0.4.0

### Features

* performance api ([#108](https://github.com/solidora/time-ts/issues/108)) ([cde88b7](https://github.com/solidora/time-ts/commit/cde88b7147813df1a8d450e55125b60326392549))

### @solidora/time-adapter-temporal 0.4.0

### Features

* performance api ([#108](https://github.com/solidora/time-ts/issues/108)) ([cde88b7](https://github.com/solidora/time-ts/commit/cde88b7147813df1a8d450e55125b60326392549))

### @solidora/time-addon-animation-frame 0.1.0

### Features

* animation-frame api addon ([#109](https://github.com/solidora/time-ts/issues/109)) ([efd5327](https://github.com/solidora/time-ts/commit/efd53279daff2b2144430fc6b532942ee5a32ed6))

## 2026-07-25

### @solidora/time 1.2.0

### ⚠ BREAKING CHANGES

* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103))
* introduce timezone and true local time support ([#88](https://github.com/solidora/time-ts/issues/88))
* code quality ([#81](https://github.com/solidora/time-ts/issues/81))

### Features

* expose host and local timezone ([#99](https://github.com/solidora/time-ts/issues/99)) ([743d237](https://github.com/solidora/time-ts/commit/743d2376591ca5835932f6b7786c49db9abed467))
* introduce timezone and true local time support ([#88](https://github.com/solidora/time-ts/issues/88)) ([77437dc](https://github.com/solidora/time-ts/commit/77437dc306047df71c1b7e9aa6961ef9753a1a28))
* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103)) ([5e6ca60](https://github.com/solidora/time-ts/commit/5e6ca60c36663ea30fcdea07b9eb3c02e7cdb9f4))


### Bug Fixes

* **core:** prevent runtime mutability when created ([#102](https://github.com/solidora/time-ts/issues/102)) ([e1678e7](https://github.com/solidora/time-ts/commit/e1678e7be4bcd7d48900e7669c5fd084bfaff547))
* issues [#104](https://github.com/solidora/time-ts/issues/104) and [#105](https://github.com/solidora/time-ts/issues/105) ([#106](https://github.com/solidora/time-ts/issues/106)) ([44c735a](https://github.com/solidora/time-ts/commit/44c735afbcfd5f0b3ad07a6fa2d845380471ec54))


### Performance Improvements

* reduce time complexity for deterministic setTimeout and setInterval ([#84](https://github.com/solidora/time-ts/issues/84)) ([a3b601b](https://github.com/solidora/time-ts/commit/a3b601b25311393daa12fc5bd34b9d0eea7c1f18))


### Code Refactoring

* code quality ([#81](https://github.com/solidora/time-ts/issues/81)) ([fb969bd](https://github.com/solidora/time-ts/commit/fb969bd1a87a87a8f2ca01f84adfe265ef2c2ccd))

### @solidora/time-adapter-dayjs 0.3.0

### ⚠ BREAKING CHANGES

* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103))
* introduce timezone and true local time support ([#88](https://github.com/solidora/time-ts/issues/88))
* code quality ([#81](https://github.com/solidora/time-ts/issues/81))

### Features

* introduce timezone and true local time support ([#88](https://github.com/solidora/time-ts/issues/88)) ([77437dc](https://github.com/solidora/time-ts/commit/77437dc306047df71c1b7e9aa6961ef9753a1a28))
* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103)) ([5e6ca60](https://github.com/solidora/time-ts/commit/5e6ca60c36663ea30fcdea07b9eb3c02e7cdb9f4))


### Code Refactoring

* code quality ([#81](https://github.com/solidora/time-ts/issues/81)) ([fb969bd](https://github.com/solidora/time-ts/commit/fb969bd1a87a87a8f2ca01f84adfe265ef2c2ccd))

### @solidora/time-adapter-luxon 0.3.0

### ⚠ BREAKING CHANGES

* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103))
* introduce timezone and true local time support ([#88](https://github.com/solidora/time-ts/issues/88))
* code quality ([#81](https://github.com/solidora/time-ts/issues/81))

### Features

* expose host and local timezone ([#99](https://github.com/solidora/time-ts/issues/99)) ([743d237](https://github.com/solidora/time-ts/commit/743d2376591ca5835932f6b7786c49db9abed467))
* introduce timezone and true local time support ([#88](https://github.com/solidora/time-ts/issues/88)) ([77437dc](https://github.com/solidora/time-ts/commit/77437dc306047df71c1b7e9aa6961ef9753a1a28))
* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103)) ([5e6ca60](https://github.com/solidora/time-ts/commit/5e6ca60c36663ea30fcdea07b9eb3c02e7cdb9f4))


### Code Refactoring

* code quality ([#81](https://github.com/solidora/time-ts/issues/81)) ([fb969bd](https://github.com/solidora/time-ts/commit/fb969bd1a87a87a8f2ca01f84adfe265ef2c2ccd))

### @solidora/time-adapter-moment 0.3.0

### ⚠ BREAKING CHANGES

* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103))
* introduce timezone and true local time support ([#88](https://github.com/solidora/time-ts/issues/88))
* code quality ([#81](https://github.com/solidora/time-ts/issues/81))

### Features

* introduce timezone and true local time support ([#88](https://github.com/solidora/time-ts/issues/88)) ([77437dc](https://github.com/solidora/time-ts/commit/77437dc306047df71c1b7e9aa6961ef9753a1a28))
* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103)) ([5e6ca60](https://github.com/solidora/time-ts/commit/5e6ca60c36663ea30fcdea07b9eb3c02e7cdb9f4))


### Code Refactoring

* code quality ([#81](https://github.com/solidora/time-ts/issues/81)) ([fb969bd](https://github.com/solidora/time-ts/commit/fb969bd1a87a87a8f2ca01f84adfe265ef2c2ccd))

### @solidora/time-adapter-moment-timezone 0.1.0

### ⚠ BREAKING CHANGES

* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103))

### Features

* expose host and local timezone ([#99](https://github.com/solidora/time-ts/issues/99)) ([743d237](https://github.com/solidora/time-ts/commit/743d2376591ca5835932f6b7786c49db9abed467))
* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103)) ([5e6ca60](https://github.com/solidora/time-ts/commit/5e6ca60c36663ea30fcdea07b9eb3c02e7cdb9f4))

### @solidora/time-adapter-native 0.3.0

### ⚠ BREAKING CHANGES

* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103))
* introduce timezone and true local time support ([#88](https://github.com/solidora/time-ts/issues/88))
* code quality ([#81](https://github.com/solidora/time-ts/issues/81))

### Features

* introduce timezone and true local time support ([#88](https://github.com/solidora/time-ts/issues/88)) ([77437dc](https://github.com/solidora/time-ts/commit/77437dc306047df71c1b7e9aa6961ef9753a1a28))
* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103)) ([5e6ca60](https://github.com/solidora/time-ts/commit/5e6ca60c36663ea30fcdea07b9eb3c02e7cdb9f4))


### Code Refactoring

* code quality ([#81](https://github.com/solidora/time-ts/issues/81)) ([fb969bd](https://github.com/solidora/time-ts/commit/fb969bd1a87a87a8f2ca01f84adfe265ef2c2ccd))

### @solidora/time-adapter-temporal 0.3.0

### ⚠ BREAKING CHANGES

* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103))
* introduce timezone and true local time support ([#88](https://github.com/solidora/time-ts/issues/88))
* code quality ([#81](https://github.com/solidora/time-ts/issues/81))

### Features

* expose host and local timezone ([#99](https://github.com/solidora/time-ts/issues/99)) ([743d237](https://github.com/solidora/time-ts/commit/743d2376591ca5835932f6b7786c49db9abed467))
* introduce timezone and true local time support ([#88](https://github.com/solidora/time-ts/issues/88)) ([77437dc](https://github.com/solidora/time-ts/commit/77437dc306047df71c1b7e9aa6961ef9753a1a28))
* make packages tree-shakable ([#103](https://github.com/solidora/time-ts/issues/103)) ([5e6ca60](https://github.com/solidora/time-ts/commit/5e6ca60c36663ea30fcdea07b9eb3c02e7cdb9f4))


### Bug Fixes

* assume Temporal namespace is already available ([#97](https://github.com/solidora/time-ts/issues/97)) ([a9837a6](https://github.com/solidora/time-ts/commit/a9837a6553a812e8c4e7cc0a86192edaeb9d9eb1)), closes [#96](https://github.com/solidora/time-ts/issues/96)


### Code Refactoring

* code quality ([#81](https://github.com/solidora/time-ts/issues/81)) ([fb969bd](https://github.com/solidora/time-ts/commit/fb969bd1a87a87a8f2ca01f84adfe265ef2c2ccd))

## 2026-07-18

### @solidora/time 1.1.0

### Bug Fixes

* automation ([#60](https://github.com/solidora/time-ts/issues/60)) ([fd3a078](https://github.com/solidora/time-ts/commit/fd3a0789ef1b02ded435678f227263531c0c0b7a))
* ci badges display on readmes ([#66](https://github.com/solidora/time-ts/issues/66)) ([2c84a73](https://github.com/solidora/time-ts/commit/2c84a73141e8eea1b4052e9f574372adabb4f5df))
* **core,plugins:** atomicity of manual advance ([#58](https://github.com/solidora/time-ts/issues/58)) ([2086dcd](https://github.com/solidora/time-ts/commit/2086dcd32ef7bd3d2ab7e105ee37314d3253507c)), closes [#56](https://github.com/solidora/time-ts/issues/56)
* **core:** prevent some scheduled callbacks to run when time is fixed ([#59](https://github.com/solidora/time-ts/issues/59)) ([bf8236c](https://github.com/solidora/time-ts/commit/bf8236c7ab1da30d32466100e0f5e7684920577c)), closes [#57](https://github.com/solidora/time-ts/issues/57)

### @solidora/time-adapter-dayjs 0.2.0

### Bug Fixes

* automation ([#60](https://github.com/solidora/time-ts/issues/60)) ([fd3a078](https://github.com/solidora/time-ts/commit/fd3a0789ef1b02ded435678f227263531c0c0b7a))
* **core,plugins:** atomicity of manual advance ([#58](https://github.com/solidora/time-ts/issues/58)) ([2086dcd](https://github.com/solidora/time-ts/commit/2086dcd32ef7bd3d2ab7e105ee37314d3253507c)), closes [#56](https://github.com/solidora/time-ts/issues/56)

### @solidora/time-adapter-luxon 0.2.0

### Bug Fixes

* automation ([#60](https://github.com/solidora/time-ts/issues/60)) ([fd3a078](https://github.com/solidora/time-ts/commit/fd3a0789ef1b02ded435678f227263531c0c0b7a))
* **core,plugins:** atomicity of manual advance ([#58](https://github.com/solidora/time-ts/issues/58)) ([2086dcd](https://github.com/solidora/time-ts/commit/2086dcd32ef7bd3d2ab7e105ee37314d3253507c)), closes [#56](https://github.com/solidora/time-ts/issues/56)

### @solidora/time-adapter-moment 0.2.0

### Bug Fixes

* automation ([#60](https://github.com/solidora/time-ts/issues/60)) ([fd3a078](https://github.com/solidora/time-ts/commit/fd3a0789ef1b02ded435678f227263531c0c0b7a))
* **core,plugins:** atomicity of manual advance ([#58](https://github.com/solidora/time-ts/issues/58)) ([2086dcd](https://github.com/solidora/time-ts/commit/2086dcd32ef7bd3d2ab7e105ee37314d3253507c)), closes [#56](https://github.com/solidora/time-ts/issues/56)

### @solidora/time-adapter-moment-timezone 0.2.0

### Bug Fixes

* automation ([#60](https://github.com/solidora/time-ts/issues/60)) ([fd3a078](https://github.com/solidora/time-ts/commit/fd3a0789ef1b02ded435678f227263531c0c0b7a))
* **core,plugins:** atomicity of manual advance ([#58](https://github.com/solidora/time-ts/issues/58)) ([2086dcd](https://github.com/solidora/time-ts/commit/2086dcd32ef7bd3d2ab7e105ee37314d3253507c)), closes [#56](https://github.com/solidora/time-ts/issues/56)

### @solidora/time-adapter-native 0.2.0

### Bug Fixes

* automation ([#60](https://github.com/solidora/time-ts/issues/60)) ([fd3a078](https://github.com/solidora/time-ts/commit/fd3a0789ef1b02ded435678f227263531c0c0b7a))
* **core,plugins:** atomicity of manual advance ([#58](https://github.com/solidora/time-ts/issues/58)) ([2086dcd](https://github.com/solidora/time-ts/commit/2086dcd32ef7bd3d2ab7e105ee37314d3253507c)), closes [#56](https://github.com/solidora/time-ts/issues/56)

### @solidora/time-adapter-temporal 0.2.0

### Bug Fixes

* automation ([#60](https://github.com/solidora/time-ts/issues/60)) ([fd3a078](https://github.com/solidora/time-ts/commit/fd3a0789ef1b02ded435678f227263531c0c0b7a))
* **core,plugins:** atomicity of manual advance ([#58](https://github.com/solidora/time-ts/issues/58)) ([2086dcd](https://github.com/solidora/time-ts/commit/2086dcd32ef7bd3d2ab7e105ee37314d3253507c)), closes [#56](https://github.com/solidora/time-ts/issues/56)

## 2026-07-16

### @solidora/time 1.0.1

### Bug Fixes

* add provenance flag when publishing to npm ([5cb1750](https://github.com/solidora/time-ts/commit/5cb175032cdbf48722a8e8f4dad5821d2303c4b7))
* npm automated publishing ([de05af4](https://github.com/solidora/time-ts/commit/de05af4f6e5e9596b808130dcb0bec1b143cedaa))

### @solidora/time-adapter-dayjs 0.1.1

### Bug Fixes

* add provenance flag when publishing to npm ([5cb1750](https://github.com/solidora/time-ts/commit/5cb175032cdbf48722a8e8f4dad5821d2303c4b7))
* npm automated publishing ([de05af4](https://github.com/solidora/time-ts/commit/de05af4f6e5e9596b808130dcb0bec1b143cedaa))

### @solidora/time-adapter-luxon 0.1.1

### Bug Fixes

* add provenance flag when publishing to npm ([5cb1750](https://github.com/solidora/time-ts/commit/5cb175032cdbf48722a8e8f4dad5821d2303c4b7))
* npm automated publishing ([de05af4](https://github.com/solidora/time-ts/commit/de05af4f6e5e9596b808130dcb0bec1b143cedaa))

### @solidora/time-adapter-moment 0.1.1

### Bug Fixes

* add provenance flag when publishing to npm ([5cb1750](https://github.com/solidora/time-ts/commit/5cb175032cdbf48722a8e8f4dad5821d2303c4b7))
* npm automated publishing ([de05af4](https://github.com/solidora/time-ts/commit/de05af4f6e5e9596b808130dcb0bec1b143cedaa))

### @solidora/time-adapter-moment-timezone 0.1.1

### Bug Fixes

* add provenance flag when publishing to npm ([5cb1750](https://github.com/solidora/time-ts/commit/5cb175032cdbf48722a8e8f4dad5821d2303c4b7))
* npm automated publishing ([de05af4](https://github.com/solidora/time-ts/commit/de05af4f6e5e9596b808130dcb0bec1b143cedaa))

### @solidora/time-adapter-native 0.1.1

### Bug Fixes

* add provenance flag when publishing to npm ([5cb1750](https://github.com/solidora/time-ts/commit/5cb175032cdbf48722a8e8f4dad5821d2303c4b7))
* npm automated publishing ([de05af4](https://github.com/solidora/time-ts/commit/de05af4f6e5e9596b808130dcb0bec1b143cedaa))

### @solidora/time-adapter-temporal 0.1.1

### Bug Fixes

* add provenance flag when publishing to npm ([5cb1750](https://github.com/solidora/time-ts/commit/5cb175032cdbf48722a8e8f4dad5821d2303c4b7))
* npm automated publishing ([de05af4](https://github.com/solidora/time-ts/commit/de05af4f6e5e9596b808130dcb0bec1b143cedaa))

## 2026-07-15

### @solidora/time 1.0.0

### ⚠ BREAKING CHANGES

* segregates concerns through interfaces ([#41](https://github.com/solidora/time-ts/issues/41))

### Features

* **scheduler:** add a scheduler ([#37](https://github.com/solidora/time-ts/issues/37)) ([1af6307](https://github.com/solidora/time-ts/commit/1af6307ba837d3707b42e8dbf42a4101dee66f05))


### Bug Fixes

* **core,repo:** adapt readmes for namespaces ([#42](https://github.com/solidora/time-ts/issues/42)) ([6b0a9e9](https://github.com/solidora/time-ts/commit/6b0a9e9d8353d26585b2a5193fa780f884aa7bfa))


### Code Refactoring

* segregates concerns through interfaces ([#41](https://github.com/solidora/time-ts/issues/41)) ([7d1a448](https://github.com/solidora/time-ts/commit/7d1a448a6057a81abf00ee5c0780673b75a770d7))

### @solidora/time-adapter-dayjs 0.1.0

### Features

* **scheduler:** add a scheduler ([#37](https://github.com/solidora/time-ts/issues/37)) ([1af6307](https://github.com/solidora/time-ts/commit/1af6307ba837d3707b42e8dbf42a4101dee66f05))

### @solidora/time-adapter-luxon 0.1.0

### Features

* **scheduler:** add a scheduler ([#37](https://github.com/solidora/time-ts/issues/37)) ([1af6307](https://github.com/solidora/time-ts/commit/1af6307ba837d3707b42e8dbf42a4101dee66f05))

### @solidora/time-adapter-moment 0.1.0

### Features

* **scheduler:** add a scheduler ([#37](https://github.com/solidora/time-ts/issues/37)) ([1af6307](https://github.com/solidora/time-ts/commit/1af6307ba837d3707b42e8dbf42a4101dee66f05))

### @solidora/time-adapter-moment-timezone 0.1.0

### Features

* **scheduler:** add a scheduler ([#37](https://github.com/solidora/time-ts/issues/37)) ([1af6307](https://github.com/solidora/time-ts/commit/1af6307ba837d3707b42e8dbf42a4101dee66f05))

### @solidora/time-adapter-native 0.1.0

### Features

* **scheduler:** add a scheduler ([#37](https://github.com/solidora/time-ts/issues/37)) ([1af6307](https://github.com/solidora/time-ts/commit/1af6307ba837d3707b42e8dbf42a4101dee66f05))

### @solidora/time-adapter-temporal 0.1.0

### Features

* **scheduler:** add a scheduler ([#37](https://github.com/solidora/time-ts/issues/37)) ([1af6307](https://github.com/solidora/time-ts/commit/1af6307ba837d3707b42e8dbf42a4101dee66f05))

<!-- aggregate-changelog:end -->

## 0.0.4 - 2026-07-08

### Added

- Sequential time adapters

### Changed

- Updated builder api
- Unminified NPM packages files
- Improved codebase and code coverage to 100%

## 0.0.3 - 2026-07-06

### Changed

- Updated TimeProviderCreator builder api
- Improved readme files
- Improved codebase

## 0.0.2 - 2026-06-30

### Fixed

- Fixed plugins packaging

## 0.0.1 - 2026-06-30

### Added

- Readme files for NPM packages

## 0.0.0 - 2026-06-29

### Added

- Initial core library
- Initial plugin for Day.js
- Initial plugin for Luxon
- Initial plugin for Moment
- Initial plugin for native Dates
- Initial plugin for Temporal
- Unit tests with 98% of code covered
