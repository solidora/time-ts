import { describe, test, type TestContext } from "vite-plus/test";
import type { ITimerAdapter } from "../bench/shared/adapters/ITimerAdapter.ts";
import { TimeProviderCompatAdapter } from "../bench/shared/adapters/TimeProviderCompatAdapter.ts";
import { TimeProviderFixedAdapter } from "../bench/shared/adapters/TimeProviderFixedAdapter.ts";
import { TimeProviderManualAdapter } from "../bench/shared/adapters/TimeProviderManualAdapter.ts";
import { TimeProviderSequentialAdapter } from "../bench/shared/adapters/TimeProviderSequentialAdapter.ts";
import {
  asyncScenarios,
  clockReadScenarios,
  schedulingScenarios,
  type Scenario,
} from "../bench/shared/scenarios.ts";

/*
  Every scenario of ../bench, run by our own time provider adapters only: CodSpeed tracks each
  bench against the default branch, so competitors would only cost run time. Each adapter's
  setup() and teardown() run outside the measured call.
*/
const suites: [string, Scenario[], (delaysMs: number[]) => ITimerAdapter[]][] = [
  [
    "scheduling",
    schedulingScenarios,
    (delaysMs) => [
      new TimeProviderManualAdapter(delaysMs),
      new TimeProviderSequentialAdapter(delaysMs),
      new TimeProviderCompatAdapter(delaysMs),
    ],
  ],
  ["async scheduling", asyncScenarios, (delaysMs) => [new TimeProviderManualAdapter(delaysMs)]],
  [
    "clock read",
    clockReadScenarios,
    () => [
      new TimeProviderManualAdapter(),
      new TimeProviderFixedAdapter(),
      new TimeProviderCompatAdapter(),
    ],
  ],
];

/** Registers `adapter` running `scenario`; CodSpeed tells an async bench by its function's type. */
function register(bench: TestContext["bench"], adapter: ITimerAdapter, scenario: Scenario) {
  const options = { beforeEach: () => adapter.setup(), afterEach: () => adapter.teardown() };
  if (scenario.async) {
    return bench(adapter.name, { ...options, async: true }, async () => {
      await scenario.run(adapter);
    });
  }
  return bench(adapter.name, options, () => {
    scenario.run(adapter);
  });
}

for (const [suite, scenarios, createAdapters] of suites) {
  describe(suite, () => {
    for (const scenario of scenarios) {
      test(scenario.name, async ({ bench }) => {
        const registrations = createAdapters(scenario.advanceDelaysMs ?? [])
          .filter(
            (adapter) =>
              scenario.requires?.every((member) => adapter[member] !== undefined) ?? true,
          )
          .map((adapter) => register(bench, adapter, scenario));
        if (registrations.length > 1) await bench.compare(...registrations);
        else await registrations[0]?.run();
      });
    }
  });
}
