# Changelog

## [0.3.0](https://github.com/solidora/time-ts/compare/time-addon-compat-v0.2.0...time-addon-compat-v0.3.0) (2026-12-27)


### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

## [0.2.0](https://github.com/solidora/time-ts/compare/time-addon-compat-v0.1.0...time-addon-compat-v0.2.0) (2026-12-22)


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

## 0.1.0 (2026-12-07)


### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

## [0.3.4](https://github.com/solidora/time-ts/compare/addon-compat-v0.3.3...addon-compat-v0.3.4) (2026-11-29)


### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))

## [0.3.3](https://github.com/solidora/time-ts/compare/addon-compat-v0.3.2...addon-compat-v0.3.3) (2026-10-29)


### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

## [0.3.2](https://github.com/solidora/time-ts/compare/addon-compat-v0.3.1...addon-compat-v0.3.2) (2026-09-28)


### Bug Fixes

* **addon-compat:** match the native call shapes on compat ([8e20837](https://github.com/solidora/time-ts/commit/8e2083733a8f6f7cfe56c6249bbd15098b675366)), closes [#183](https://github.com/solidora/time-ts/issues/183)

## [0.3.1](https://github.com/solidora/time-ts/compare/addon-compat-v0.3.0...addon-compat-v0.3.1) (2026-09-26)


### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

## [0.3.0](https://github.com/solidora/time-ts/compare/addon-compat-v0.2.1...addon-compat-v0.3.0) (2026-09-24)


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

## [0.2.1](https://github.com/solidora/time-ts/compare/addon-compat-v0.2.0...addon-compat-v0.2.1) (2026-09-22)


### Bug Fixes

* correct the npm keywords and the moment-timezone description ([1befcbe](https://github.com/solidora/time-ts/commit/1befcbec2e65577f819bdf4af761be0129b9c2fc))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* point every package's readme badges at its own package ([fddacae](https://github.com/solidora/time-ts/commit/fddacae809f6f6d973327be72e96f92a52bd7e23))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

## [0.2.0](https://github.com/solidora/time-ts/compare/addon-compat-v0.1.0...addon-compat-v0.2.0) (2026-09-20)


### ⚠ BREAKING CHANGES

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170))

### Features

* idle callbacks ([#165](https://github.com/solidora/time-ts/issues/165)) ([f50df4f](https://github.com/solidora/time-ts/commit/f50df4f8cb52370d14e5bc11ea35e1f96131e87e))


### Bug Fixes

* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))


### Code Refactoring

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170)) ([2c62f61](https://github.com/solidora/time-ts/commit/2c62f61a27c298513ce201f4875c90b42691f642))

## [0.1.0](https://github.com/solidora/time-ts/compare/addon-compat-v0.0.1...addon-compat-v0.1.0) (2026-09-14)


### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* makes runtimes, timer handles and addons disposable or abortable ([#152](https://github.com/solidora/time-ts/issues/152)) ([2ead7d7](https://github.com/solidora/time-ts/commit/2ead7d74e4abbf8504b12990b20663b413c752c2))
* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))
