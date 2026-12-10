# AGENTS.md

Instructions for AI coding agents working in this repository. This is a
distillation for quick reference — [DEVELOPMENT.md](./DEVELOPMENT.md) and
[ARCHITECTURE.md](./ARCHITECTURE.md) are the fuller, human-oriented versions
and take precedence if anything here goes stale.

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

Then, from the repo root:

```bash
vp install
```

This is a Bun workspace monorepo (`packages/*`, `tools/*`).

## Commands

| Command                                          | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `vp test`                                        | Run all tests                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `vp test --coverage`                             | Run all tests with coverage (also runs in CI)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `vp run build`                                   | Build every package                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `vp check`                                       | Format, lint, and type-check the **current** package (run it from inside `packages/<name>/`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `vp run -r check`                                | Same, for every package, plus a JSR publish dry run and a JSDoc coverage check of each publishable one (needs Deno)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `vp run verify-packages`                         | Pack every publishable package and check the tarball's contents and `exports` (needs a build first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `vp run fallow`                                  | Codebase analysis (fallow), failing on any function with a CRAP score of 6 or more. Reads `vp test --coverage` output, so run that first (also runs in CI)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `vp run mutation`                                | Mutation testing (fallow) of the packages' `src`, reusing cached results of unchanged code. Needs a build and a committed worktree. Too slow for agents: never run it unless explicitly asked                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `vp run @solidora/time-benchmark#bench:gate`     | Benches each time provider adapter against a build of the newest BENCHMARK.md entry's commit on the same machine, in alternating blocks (first one swapped each pass), on per-pass trimmed means; fails above 5% slower; when at most 5 tests are 5-20% slower, they get a second attempt with twice the passes, and fail only if slower in both with the last 95% confidence interval entirely past 5%. Only measures the scenarios running a function, or a package whose build config, changed since that commit (V8 coverage of the timed run, matched by name), all of them when a root build config or bench file changed. Takes a few minutes |
| `vp run @solidora/time-benchmark#bench:codspeed` | Benches the time provider adapters (no competitors) through CodSpeed; only measures under the CodSpeed runner, e.g. `codspeed run -m simulation -- vp run --no-cache @solidora/time-benchmark#bench:codspeed` (runs in CI on pull requests and main pushes, `.github/workflows/codspeed.yml`)                                                                                                                                                                                                                                                                                                                                                        |
| `vp run ready`                                   | Full local gate: build, check, verify-packages, test, fallow, bench:gate, mutation. Runs mutation testing, so the same rule applies                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `vp run <pkg>#<script>`                          | Run one package's script from the repo root, e.g. `vp run @solidora/time#build`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

A package normally needs to be built (`vp run build`) before another package
that imports it (e.g. an adapter importing `@solidora/time`) will
type-check or run, since workspace packages resolve through their built
`dist/` via `exports` in `package.json`.

## Conventions

- TypeScript, written as ESM. Each package's source lives in its own
  `packages/<name>/src/`, and is published as both an ESM and a CJS build.
- Conventional Commits, enforced by commitlint in CI, driving
  automated versioning and the changelog — e.g. `fix(core): ...`,
  `feat(adapter-luxon): ...`.
- Branch names matching `<type>/<description>` (`ai|bugfix|chore|ci|dependabot|docs|feat|feature|fix|hotfix|perf|release|refactor|test`),
  enforced in CI.
- Every bug fix needs a regression test. A change to an adapter's _runtime
  behavior_ belongs in the shared spec (`packages/test-shared`, run against
  every adapter) rather than a single adapter's test file, unless the behavior
  is genuinely adapter-specific.
- A new adapter needs both a `packages/test` entry (unit-level, against
  source) and a `packages/test-e2e` entry (smoke test against the built
  `dist` output). A new addon needs its own suite under
  `packages/<addon>/test/` and a `packages/test-treeshake` fixture pair under
  `fixtures/with-<addon>-addon/`. Either also needs everything publishing it
  takes - a `deno.json`, a `LICENSE` copy, the root `deno.json` workspace
  entry, both release configs and the manifest, the standard scripts, the
  README badges - which [DEVELOPMENT.md](./DEVELOPMENT.md#adding-a-package)
  lists in full.
- Every public API needs JSDoc, to keep JSR's documentation score at 100%.
  Keep it as short as possible, with the tags (`@param`, `@returns`,
  `@throws`, ...) kept and just as short.
- Exported declarations need explicit types (`isolatedDeclarations` in `tsconfig.packages.json`).
- The built types are type-checked on the README minimum TypeScript (5.2): in CI by the shared `typescript-floor` action, locally by `packages/test-e2e`'s `check:ts-floor`. Move both with the READMEs.
- No comment that restates what the code does - it has to read on its own. A
  short comment is right where the reason isn't in the code: why a choice was
  made, why the obvious alternative is wrong, or what a test pins down.
- Extended docs live on the org website, in
  [solidora/solidora.github.io](https://github.com/solidora/solidora.github.io)
  under `website/typescript/time/`. Update every README in the same change as the code it
  describes, and the website in a matching PR there: they must never diverge from the code.
- Packages under `packages/*` are versioned and released **independently**
  (see [DEVELOPMENT.md](./DEVELOPMENT.md#releasing)) — don't assume `core` and the adapters
  share a version number.

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full picture: the core
abstractions (clock/timers/converter/timings), the adapter
pattern, how an addon attaches its facade to a runtime, why "full"
(timezone-aware) and "UTC-only" adapters are separate interface hierarchies,
and how the test suites are organized.

## Gotchas

- Branch names and commit messages are checked only in CI, by the shared
  `lint-commits.yml` workflow in solidora/_workflows, which owns the rules. The only
  local hook is `.vite-hooks/pre-commit` (`vp staged`).
- Each adapter's `peerDependencies["@solidora/time"]` range must cover
  whatever `core` version the adapter actually requires. When a release takes
  `core` outside a dependent's range, the shared release workflow moves the
  range and releases the dependent in the same release PR; raising it by hand
  is only needed when an adapter starts requiring a newer `core`.
- Workflows tell a release apart through the shared `release-context` action of
  solidora/_workflows only
  (`release-pr`, `release-merge`); never test a release commit's message or branch name
  elsewhere. the shared `ts-release` workflow keeps release-please's own `releases_created`.
