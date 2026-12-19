# Changelog

## [0.2.0](https://github.com/solidora/time-ts/compare/time-addon-idle-v0.1.0...time-addon-idle-v0.2.0) (2026-12-19)


### ⚠ BREAKING CHANGES

* `asFixed()`, `asSequential()`, `withSequentialTime()` and `withTimePausedFromDepth()` are removed. Use `asArranged()`, `withTimeSequence([...], { pausedFromDepth })` and `{ time, as }` items. A sequence now throws a RangeError on the read after its last time unless `whenExhausted` is "cycle" or "repeatLast". The adapters' `createSequentialRuntime()` and `BaseSequentialRuntime` take an options object instead of `timePausedFromDepth`.
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260))
* Node 18 and Deno before 1.43 are no longer supported.

### Features

* replace asFixed() and asSequential() with asArranged() ([#263](https://github.com/solidora/time-ts/issues/263)) ([ed8d564](https://github.com/solidora/time-ts/commit/ed8d5647dbca58ad483dbdb5c3d7b72c5bc0f228))
* require Bun 1.1.27 and link the requirements to the website ([#260](https://github.com/solidora/time-ts/issues/260)) ([dd00597](https://github.com/solidora/time-ts/commit/dd00597cc37dbb81f0adca5f88d87b0f57388e3f))
* require Node 20.4, Deno 1.43 or Bun 1.0.23 ([#242](https://github.com/solidora/time-ts/issues/242)) ([49630e8](https://github.com/solidora/time-ts/commit/49630e88ca677d9503390db76a5853512fda7e4b))

### Dependencies

* accept @solidora/time ^0.2.0 as peer dependency

## 0.1.0 (2026-12-07)


### ⚠ BREAKING CHANGES

* the `plugin` export and the *Plugin types are renamed to `adapter` and *Adapter.

### Miscellaneous Chores

* move to the solidora org as @solidora/time ([#220](https://github.com/solidora/time-ts/issues/220)) ([88ed43d](https://github.com/solidora/time-ts/commit/88ed43d9b6adda7d0485921c76e03aa3bfe3c63b))

## [0.3.2](https://github.com/solidora/time-ts/compare/addon-idle-v0.3.1...addon-idle-v0.3.2) (2026-11-29)


### Bug Fixes

* add minimum requirements to package README ([#208](https://github.com/solidora/time-ts/issues/208)) ([f060817](https://github.com/solidora/time-ts/commit/f060817a7b69bbfcff0d9cd4e709d32d94ae7fb3))

## [0.3.1](https://github.com/solidora/time-ts/compare/addon-idle-v0.3.0...addon-idle-v0.3.1) (2026-10-29)


### Bug Fixes

* **addon-idle,addon-animation-frame:** type With*Api from /deterministic as deterministic ([3123515](https://github.com/solidora/time-ts/commit/31235158d8e0a36fe858745c17972eb39b271ba4)), closes [#184](https://github.com/solidora/time-ts/issues/184)


### Performance Improvements

* **core,plugins,addons:** improve overall performances ([#187](https://github.com/solidora/time-ts/issues/187)) ([515897b](https://github.com/solidora/time-ts/commit/515897b90571e8f80dd41fbb10e56be8c298866e))

## [0.3.0](https://github.com/solidora/time-ts/compare/addon-idle-v0.2.1...addon-idle-v0.3.0) (2026-09-28)


### Features

* clock move ([#181](https://github.com/solidora/time-ts/issues/181)) ([e29376b](https://github.com/solidora/time-ts/commit/e29376be7a42271d3e15fa9261605a50610c2605))


### Bug Fixes

* **addon-compat:** match the native call shapes on compat ([8e20837](https://github.com/solidora/time-ts/commit/8e2083733a8f6f7cfe56c6249bbd15098b675366)), closes [#183](https://github.com/solidora/time-ts/issues/183)
* require core 4.1.0 where the clock move APIs are used ([b46c315](https://github.com/solidora/time-ts/commit/b46c315557b1ce514063e446d744be33903e93d2))

## [0.2.1](https://github.com/solidora/time-ts/compare/addon-idle-v0.2.0...addon-idle-v0.2.1) (2026-09-26)


### Bug Fixes

* **docs:** reduce amount jsdoc to reduce packages sizes ([22a03d4](https://github.com/solidora/time-ts/commit/22a03d4d6672b63a56d6c69209d3efdb328124bd))

## [0.2.0](https://github.com/solidora/time-ts/compare/addon-idle-v0.1.1...addon-idle-v0.2.0) (2026-09-24)


### Features

* dry-run and publish every package to both npm and JSR ([a937b71](https://github.com/solidora/time-ts/commit/a937b71a618690a46147ce853d18aae10490aec3))
* publish a CommonJS build next to the ESM one ([c114f25](https://github.com/solidora/time-ts/commit/c114f25b9cef138771b3de568e4ee3e0c64dc397))


### Bug Fixes

* accept node 18.18 in every published package's engines ([6927c1f](https://github.com/solidora/time-ts/commit/6927c1f80daa5a66793f034dc1fff8f763767412))
* ship the MIT notice with every published package ([206ecd4](https://github.com/solidora/time-ts/commit/206ecd4589a3c66a7ffc04f11a4f449701c17346))

## [0.1.1](https://github.com/solidora/time-ts/compare/addon-idle-v0.1.0...addon-idle-v0.1.1) (2026-09-22)


### Bug Fixes

* **core:** throw on a disposed runtime ([cd8311e](https://github.com/solidora/time-ts/commit/cd8311e018a058a18e678b1360bc03383ef6c712))
* correct the npm keywords and the moment-timezone description ([1befcbe](https://github.com/solidora/time-ts/commit/1befcbec2e65577f819bdf4af761be0129b9c2fc))
* declare node &gt;=20.4.0 in every published package's engines ([58ad7e7](https://github.com/solidora/time-ts/commit/58ad7e7ab8b60abc123c937a7de8cb32038e5682))
* review implementation ([#172](https://github.com/solidora/time-ts/issues/172)) ([10ed757](https://github.com/solidora/time-ts/commit/10ed7571a2ebd4395e2733705fe29898f9f15dc1))

## [0.1.0](https://github.com/solidora/time-ts/compare/addon-idle-v0.0.1...addon-idle-v0.1.0) (2026-09-20)


### ⚠ BREAKING CHANGES

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170))

### Features

* idle callbacks ([#165](https://github.com/solidora/time-ts/issues/165)) ([f50df4f](https://github.com/solidora/time-ts/commit/f50df4f8cb52370d14e5bc11ea35e1f96131e87e))


### Bug Fixes

* **addon-idle:** register the package for release and document it ([787d41a](https://github.com/solidora/time-ts/commit/787d41a329e97fc83be09471b1403a54fd6155d6))
* require @time-provider/core ^3.0.0 in plugin and addon peer ranges ([cc560c8](https://github.com/solidora/time-ts/commit/cc560c8a66c31c02b2687a4c4fc6c579620c0a0b))


### Code Refactoring

* reshape api ([#170](https://github.com/solidora/time-ts/issues/170)) ([2c62f61](https://github.com/solidora/time-ts/commit/2c62f61a27c298513ce201f4875c90b42691f642))
