# Changelog

## [0.3.0](https://github.com/solidora/time-ts/compare/time-adapter-luxon-v0.2.0...time-adapter-luxon-v0.3.0) (2026-12-27)


### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

## [0.2.0](https://github.com/solidora/time-ts/compare/time-adapter-luxon-v0.1.0...time-adapter-luxon-v0.2.0) (2026-12-22)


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

## 0.1.0 (2026-12-07)


### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

## [0.9.0](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.8.0...plugin-luxon-v0.9.0) (2026-11-29)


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

## [0.8.0](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.7.1...plugin-luxon-v0.8.0) (2026-11-16)


### Features

* **crap-score:** introduce code quality crap score threshold ([#191](https://github.com/solidora/time-ts/issues/191)) ([9ac078a](https://github.com/solidora/time-ts/commit/9ac078aa1178344d007299b27a5b2244112d834e))

## [0.7.1](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.7.0...plugin-luxon-v0.7.1) (2026-10-29)


### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

## [0.7.0](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.6.1...plugin-luxon-v0.7.0) (2026-09-28)


### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))


### Bug Fixes

* require core 4.1.0 where the clock move APIs are used ([b46c315](https://github.com/solidora/time-ts/commit/b46c315557b1ce514063e446d744be33903e93d2))

## [0.6.1](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.6.0...plugin-luxon-v0.6.1) (2026-09-26)


### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

## [0.6.0](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.5.2...plugin-luxon-v0.6.0) (2026-09-24)


### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* **plugin-luxon:** accept a DateTime from another copy of luxon ([c97b5f5](https://github.com/solidora/time-ts/commit/c97b5f521838fc5126c0eb8edb86fc0acc29234c))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))
* widen the date-library peer ranges to the oldest versions that pass ([51afc4e](https://github.com/solidora/time-ts/commit/51afc4ea32671b767b27d8f734952f61c828770b))

## [0.5.2](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.5.1...plugin-luxon-v0.5.2) (2026-09-22)


### Bug Fixes

* correct the npm keywords and the moment-timezone description ([1befcbe](https://github.com/solidora/time-ts/commit/1befcbec2e65577f819bdf4af761be0129b9c2fc))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* point every package's readme badges at its own package ([fddacae](https://github.com/solidora/time-ts/commit/fddacae809f6f6d973327be72e96f92a52bd7e23))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

## [0.5.1](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.5.0...plugin-luxon-v0.5.1) (2026-09-20)


### Bug Fixes

* require @time-provider/core ^2.0.0 in plugin and addon peer ranges ([94e07e7](https://github.com/solidora/time-ts/commit/94e07e7c3ebf003244ed34181a4a565ad0f67043))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))

## [0.5.0](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.4.1...plugin-luxon-v0.5.0) (2026-09-14)


### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))

## [0.4.1](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.4.0...plugin-luxon-v0.4.1) (2026-08-10)


### Bug Fixes

* **plugin-luxon:** [#127](https://github.com/solidora/time-ts/issues/127) ([#128](https://github.com/solidora/time-ts/issues/128)) ([34d7b66](https://github.com/solidora/time-ts/commit/34d7b6686fbafa8e2cb2f29007ef565ec9b66343))
* **plugins:** bump peered dependencies to core to its next version ([b5cc641](https://github.com/solidora/time-ts/commit/b5cc641901d0b9a8d7660b849d1026dd23991a87))
* **release:** use real semver versioning instead of always-bump-minor ([#131](https://github.com/solidora/time-ts/issues/131)) ([5130ec8](https://github.com/solidora/time-ts/commit/5130ec886909502640a428cabd08da4effd82f0c))

## [0.4.0](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.3.0...plugin-luxon-v0.4.0) (2026-08-01)


### Features

* performance api ([#108](https://github.com/solidora/time-ts/issues/108)) ([cde88b7](https://github.com/solidora/time-ts/commit/cde88b7147813df1a8d450e55125b60326392549))

## [0.3.0](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.2.0...plugin-luxon-v0.3.0) (2026-07-25)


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

## [0.2.0](https://github.com/solidora/time-ts/compare/plugin-luxon-0.1.1...plugin-luxon-v0.2.0) (2026-07-18)


### Bug Fixes

* automation ([#60](https://github.com/solidora/time-ts/issues/60)) ([fd3a078](https://github.com/solidora/time-ts/commit/fd3a0789ef1b02ded435678f227263531c0c0b7a))
* **core,plugins:** atomicity of manual advance ([#58](https://github.com/solidora/time-ts/issues/58)) ([2086dcd](https://github.com/solidora/time-ts/commit/2086dcd32ef7bd3d2ab7e105ee37314d3253507c)), closes [#56](https://github.com/solidora/time-ts/issues/56)

## [0.1.1](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.1.0...plugin-luxon-v0.1.1) (2026-07-16)


### Bug Fixes

* add provenance flag when publishing to npm ([5cb1750](https://github.com/solidora/time-ts/commit/5cb175032cdbf48722a8e8f4dad5821d2303c4b7))
* npm automated publishing ([de05af4](https://github.com/solidora/time-ts/commit/de05af4f6e5e9596b808130dcb0bec1b143cedaa))

## [0.1.0](https://github.com/solidora/time-ts/compare/plugin-luxon-v0.0.4...plugin-luxon-v0.1.0) (2026-07-15)


### Features

* **scheduler:** add a scheduler ([#37](https://github.com/solidora/time-ts/issues/37)) ([1af6307](https://github.com/solidora/time-ts/commit/1af6307ba837d3707b42e8dbf42a4101dee66f05))
