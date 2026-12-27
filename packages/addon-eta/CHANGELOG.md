# Changelog

## [0.3.0](https://github.com/solidora/time-ts/compare/time-addon-eta-v0.2.0...time-addon-eta-v0.3.0) (2026-12-27)


### ⚠ BREAKING CHANGES

* @solidora/time ^0.3.0 is required: update the packages together.

### Bug Fixes

* require @solidora/time ^0.3.0 as peer dependency

## [0.2.0](https://github.com/solidora/time-ts/compare/time-addon-eta-v0.1.0...time-addon-eta-v0.2.0) (2026-12-22)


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

## 0.1.0 (2026-12-07)


### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

## [0.5.1](https://github.com/solidora/time-ts/compare/addon-eta-v0.5.0...addon-eta-v0.5.1) (2026-11-29)


### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))

## [0.5.0](https://github.com/solidora/time-ts/compare/addon-eta-v0.4.1...addon-eta-v0.5.0) (2026-09-28)


### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))

## [0.4.1](https://github.com/solidora/time-ts/compare/addon-eta-v0.4.0...addon-eta-v0.4.1) (2026-09-26)


### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

## [0.4.0](https://github.com/solidora/time-ts/compare/addon-eta-v0.3.1...addon-eta-v0.4.0) (2026-09-24)


### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))

## [0.3.1](https://github.com/solidora/time-ts/compare/addon-eta-v0.3.0...addon-eta-v0.3.1) (2026-09-22)


### Bug Fixes

* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

## [0.3.0](https://github.com/solidora/time-ts/compare/addon-eta-v0.2.0...addon-eta-v0.3.0) (2026-09-20)


### ⚠ BREAKING CHANGES

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170))

### Features

* idle callbacks ([#165](https://github.com/solidora/time-ts/issues/165)) ([f50df4f](https://github.com/solidora/time-ts/commit/f50df4f8cb52370d14e5bc11ea35e1f96131e87e))


### Bug Fixes

* require @time-provider/core ^2.0.0 in plugin and addon peer ranges ([94e07e7](https://github.com/solidora/time-ts/commit/94e07e7c3ebf003244ed34181a4a565ad0f67043))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))


### Code Refactoring

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170)) ([2c62f61](https://github.com/solidora/time-ts/commit/2c62f61a27c298513ce201f4875c90b42691f642))

## [0.2.0](https://github.com/solidora/time-ts/compare/addon-eta-v0.1.0...addon-eta-v0.2.0) (2026-09-14)


### ⚠ BREAKING CHANGES

* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150))

### Features

* makes runtimes, timer handles and addons disposable or abortable ([#152](https://github.com/solidora/time-ts/issues/152)) ([2ead7d7](https://github.com/solidora/time-ts/commit/2ead7d74e4abbf8504b12990b20663b413c752c2))
* rewrite main timers api (once, every, recurring, wait) and add compat addon ([#150](https://github.com/solidora/time-ts/issues/150)) ([fe68409](https://github.com/solidora/time-ts/commit/fe684096744f7fceddd4d5e58167a16841fad068))

## [0.1.0](https://github.com/solidora/time-ts/compare/addon-eta-v0.0.1...addon-eta-v0.1.0) (2026-08-10)


### Features

* **addon-eta:** add eta addon ([#140](https://github.com/solidora/time-ts/issues/140)) ([78967c2](https://github.com/solidora/time-ts/commit/78967c20a76eb811f327d6517e551738cad4b375))
* **core:** export the manual Time-Provider types and addon facade shapes ([30a6290](https://github.com/solidora/time-ts/commit/30a629093e6b280806afb20ba6e472103a09378d))
