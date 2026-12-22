import { test } from "vite-plus/test";

interface IScenario<TState, TResult> {
  setup: () => TState;
  run: (state: TState) => TResult;
  check: (result: Awaited<TResult>) => boolean;
  teardown?: (state: TState) => void;
}

/**
 * Registers one benchmark: `setup` runs before each iteration and `teardown` after it, both
 * outside the measurement, so only `run` is measured. `check` validates what `run` returned after
 * the measurement: a scenario that stops doing its work fails instead of getting faster.
 */
function register<TState, TResult>(
  name: string,
  scenario: IScenario<TState, TResult>,
  awaits: boolean,
): void {
  test(name, async ({ bench }) => {
    let state: TState;
    let result: Awaited<TResult>;
    const hooks = {
      beforeEach: () => {
        state = scenario.setup();
      },
      afterEach: () => {
        if (!scenario.check(result)) {
          throw new Error(`${name}: unexpected result ${JSON.stringify(result)}`);
        }
        scenario.teardown?.(state);
      },
    };
    // The CodSpeed integration awaits the measured function only when it is declared async.
    const measured = awaits
      ? async () => {
          result = await scenario.run(state);
        }
      : () => {
          result = scenario.run(state) as Awaited<TResult>;
        };
    await bench(name, hooks, measured).run();
  });
}

/** Registers a synchronous scenario; see {@link register}. */
export function benchmark<TState, TResult>(
  name: string,
  scenario: IScenario<TState, TResult>,
): void {
  register(name, scenario, false);
}

/** Registers a scenario whose `run` returns a promise, awaited inside the measurement. */
export function asyncBenchmark<TState, TResult>(
  name: string,
  scenario: IScenario<TState, Promise<TResult>>,
): void {
  register(name, scenario, true);
}

/** A fixed pseudo-random sequence (LCG), so every run schedules the same delays. */
export function pseudoRandom(seed: number): () => number {
  let value = seed;
  return () => {
    value = (value * 1_103_515_245 + 12_345) % 2_147_483_648;
    return value / 2_147_483_648;
  };
}
