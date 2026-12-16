# Contributing to @solidora/time

Thanks for your interest in contributing. This guide covers reporting bugs
and requesting features, the development setup, workflow, and quality
expectations.

## Reporting Bugs and Requesting Features

**Found a security vulnerability?** Don't open a public issue - see
[SECURITY.md](./SECURITY.md) for private reporting instead.

For anything else, check [open issues](https://github.com/solidora/time-ts/issues)
first to avoid filing a duplicate, then:

- **Bug report:** open a [Bug report](https://github.com/solidora/time-ts/issues/new?template=bug_report.yml).
  It asks for the affected package(s) and version, a minimal reproduction,
  expected vs. actual behavior, and your runtime (Node/Bun version or
  browser) - the more of that you can fill in, the faster it's actionable.
- **Feature request or new adapter idea:** open a
  [Feature request](https://github.com/solidora/time-ts/issues/new?template=feature_request.yml).
  Describe the problem you're trying to solve rather than just the API you
  have in mind - it's easier to evaluate and may already be solvable another
  way. Requesting a new date-library adapter, or a new addon, fits here too;
  see [ARCHITECTURE.md](./ARCHITECTURE.md) for what an adapter has to implement
  and how an addon attaches to a runtime, if you want to gauge the shape of
  the work yourself.
- **Something else, or neither template fits:** open a blank issue.

## Setup

Requires two tools installed and available in the PATH:

- [Vite+](https://viteplus.dev/) (`vp`, including `vpx`). See the [installation guide](https://viteplus.dev/guide/), or install directly:

  ```bash
  curl -fsSL https://vite.plus | bash   # macOS/Linux
  irm https://vite.plus/ps1 | iex       # Windows (PowerShell)
  ```

- [Deno](https://deno.com/), which is used by `vp run check` to ensure publishability on deno and check JSDoc coverage.
  See the [installation guide](https://docs.deno.com/runtime/getting_started/installation/), or install directly:

  ```bash
  curl -fsSL https://deno.land/install.sh | sh   # macOS/Linux
  irm https://deno.land/install.ps1 | iex        # Windows (PowerShell)
  ```

_Note: Vite+ will automatically download the pinned package manager version (currently [Bun](https://bun.com/)) and a compatible [Node.js](https://nodejs.org/) runtime if they aren't already available on your system._

```bash
git clone https://github.com/solidora/time-ts.git
cd time-ts
vp install
```

## Development Commands

| Command                                      | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `vp test`                                    | Run all tests                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `vp test --coverage`                         | Run all tests with coverage and ensure a CRAP score below 6 (also runs in CI)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `vp run build`                               | Build every package                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `vp check`                                   | Format, lint, and type-check the current package                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `vp run -r check`                            | Format, lint, and type-check every package, dry-run each JSR publish, and check its JSDoc coverage (needs Deno)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `vp run verify-packages`                     | Pack every publishable package and check the tarball's contents and `exports` (needs a build first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `vp run mutation`                            | Run mutation testing (fallow) on the packages' `src` (also runs in CI); results of unchanged code come from the cache in `.fallow/mutation`. Needs a build and a committed worktree                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `vp run @solidora/time-benchmark#bench:gate` | Build the newest BENCHMARK.md entry's commit in a temporary worktree and fail if a time provider adapter is more than 5% slower than on it, measured on the same machine in alternating blocks (the first one swapped on each pass) and judged on per-pass trimmed means; when up to 5 tests fail, none more than 20% slower, they get a second attempt with twice the passes, and fail only if slower in both attempts with the last one's 95% confidence interval entirely past 5%; only measures the scenarios running a function, or a package whose build config, changed since that commit, all of them when a root build config or bench file changed (also runs in CI on pushes to main, release merges excepted) |
| `vp run ready`                               | Run build, check, verify-packages, test, bench:gate and mutation - the full local gate                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

Run a command for a single package from its directory, or use `vp run <pkg>#<script>`
from the repo root.

## Making Changes

1. Fork the repository and create a branch from `main`.
2. Name the branch `<type>/<description>`, where `<type>` is one of `bugfix`,
   `chore`, `ci`, `docs`, `feat`, `feature`, `fix`, `hotfix`, `perf`,
   `release`, `refactor` or `test` (see
   [conventionalbranch.org](https://conventionalbranch.org)). `ai` and
   `dependabot` are accepted too, but they belong to this repo's automated
   contributors. CI enforces this.
3. Write or update tests for your changes. New code is expected to keep
   code coverage at 100% and have a CRAP score below 6; see [ARCHITECTURE.md](./ARCHITECTURE.md#testing) for
   how the test suites are organized.
4. Run the full local gate before pushing:
   ```bash
   vp run ready
   ```
5. Commit using [Conventional Commits](https://www.conventionalcommits.org/)
   (e.g. `feat(adapter-luxon): ...`, `fix(core): ...`). CI enforces this
   with commitlint, and the commit
   history drives automated versioning and the changelog (see
   [Releasing](#releasing)).
6. Open a pull request against `main`.

## Code Style

- **TypeScript, written as ESM.** Each package's source lives in its own
  `packages/<name>/src/`, and is published as both an ESM and a CJS build.
- **Formatting, linting, and type-checking** are all driven by `vp check`
  (per package) or `vp run -r check` (whole repo). Fix everything it
  reports; `vp check --fix` will auto-fix what it can, and the pre-commit
  hook already runs it on staged files.
  There is no separate `tsc` step (apart from the minimum TypeScript checks
  below): `vp check` type-checks with the
  TypeScript checker bundled in Vite+, and the website's `check` script adds
  `vue-tsc` for its Vue files.
- **Exported declarations need explicit types** (`isolatedDeclarations`),
  so the `.d.ts` files can be emitted without the type checker. `vp check`
  doesn't catch a missing annotation, the package build (`vp pack`) fails on it.
- **The published types are checked on the minimum TypeScript versions**
  listed in each README's "Minimum requirements". `packages/test-e2e`'s
  `check:ts-floor` (part of `vp run ready`) type-checks the e2e tests (ESM
  `.d.mts`) and every built `.d.cts` (`node10`, no `esModuleInterop`) with
  TypeScript 5.2, fetched on demand; CI runs the same configs through the
  shared `typescript-floor` action. When the floor moves, change the
  configs, that script and the action with the READMEs.
- **`@solidora/time` has zero runtime dependencies**, each adapter
  depends only on `core` and the date library it adapts, and each addon
  depends only on `core`. Don't add a new runtime dependency without a strong
  reason.

## Testing

We use [Vitest](https://vitest.dev/) via `vp test`.

- Every bug fix needs a regression test.
- A change to an adapter's runtime behavior should be added to the shared spec
  in `packages/test-shared` (run against every adapter) rather than to a
  single adapter's test file, unless the behavior is genuinely
  adapter-specific.
- A new adapter needs an entry in `packages/test` (unit-level, against
  source) and `packages/test-e2e` (a smoke test against the built `dist`
  output).
- A new addon needs its own suite under `packages/<addon>/test/` and a
  `packages/test-treeshake` fixture pair (`fixtures/with-<addon>-addon/`),
  proving each entry point pulls in only its own code. Behavior every adapter
  has to keep working once the addon is composed belongs in the shared spec,
  next to the cron addon's.

## Adding a package

A new adapter or addon publishes to npm and to [JSR](https://jsr.io/@solidora),
so beyond its `src/`, its tests and its README it needs:

- a `deno.json` carrying `name`, `version`, `exports` and `publish.include`, kept
  in step with `package.json` - `vp run verify-packages` fails when the name
  or the version disagree;
- its path in the root `deno.json` workspace array;
- a `LICENSE` copy, byte-identical to the repository's, since npm only packs one
  sitting in the package directory;
- an entry in `release-please-config.json`, in `release-please-config.hotfix.json`
  and in `.release-please-manifest.json` - a package missing from any of them
  never publishes, and nothing else notices;
- the same `build`, `check`, `release`, `release:dry-run` and `prepublishOnly`
  scripts every other package has, since the check and publish jobs call them by
  name;
- the badge block from an existing README, retargeted at the new package.

All of it is enforced somewhere in CI, so copying the closest existing package
and renaming is the surest way not to miss one.

## Pull Request Guidelines

- Keep PRs focused. One change per PR.
- Write a clear title and description explaining what and why. The PR title
  is itself linted as a Conventional Commit, since a squash-merge uses it as
  the final commit message on `main`.
- Ensure CI passes: branch name, commit lint, build, check, test with
  coverage. See the `Push` workflow
  ([`.github/workflows/push.yml`](.github/workflows/push.yml)).

## Releasing

Releases are automated by [release-please](https://github.com/googleapis/release-please),
driven entirely by Conventional Commit messages on `main` - there is no
manual version bump or changelog edit.

1. Every commit merged to `main` is analyzed by release-please
   ([`.github/workflows/release-please.yml`](.github/workflows/release-please.yml),
   which runs the shared `ts-release` workflow of solidora/_workflows).
   Each package under `packages/*` is versioned and released independently
   (`release-please-config.json`), keeping an open "release PR" per package
   up to date with the next version number and changelog entry. When a
   release takes a package outside the `peerDependencies` range of a package
   depending on it, that range moves to the new version and the dependent
   gets a patch release in the same PR.
2. Merging a release PR runs the root `post-release` script (changelog and
   `BENCHMARK.md` aggregation) and a dry run of every released package's publish, to both
   npm and [JSR](https://jsr.io/@solidora). Only once all of them pass
   does a per-package publish job run the package's `release` script: the
   packages another released package depends on (core) first, then every
   other package, since JSR needs the new core published before a package
   depending on it. The script stages the package on npm
   with `vp pm stage publish --provenance`, then publishes it to JSR with
   `deno publish`. Both authenticate through GitHub OIDC, so no registry
   token is stored in this repository.
3. A maintainer approves the staged version from npm (2FA required) before
   it becomes installable there. JSR has no staging, so the JSR version is
   live as soon as the publish job succeeds. If JSR fails after npm staged
   the version, reject it with `npm stage reject` so neither registry ships
   it.

`hotfix/*` branches follow the same pipeline against
`release-please-config.hotfix.json` instead, for versioning a fix
independently of whatever is queued on `main`.

## Project Structure

See [ARCHITECTURE.md](./ARCHITECTURE.md) for how the packages fit together:
the core abstractions, the adapter pattern, how an addon attaches its
facade to a runtime, why "full" and "UTC-only" adapters are separate interface
hierarchies, and how the test suites are organized.
