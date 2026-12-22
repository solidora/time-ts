import { expect, test } from "vite-plus/test";

/** A Monday, so weekday cron schedules start firing on the first day. */
export const START = "2026-01-05T00:00:00.000Z";

export const TIMEZONE = "Europe/Paris";

const START_MS = Date.parse(START);

/** Distinct ISO strings, so no library can answer a parse from a cache of the last input. */
export const ISO_INPUTS: readonly string[] = Array.from({ length: 100 }, (_, i) =>
  new Date(START_MS + i * 3_723_001).toISOString(),
);

/** Written by every benchmark, so the engine can't drop the work as dead code. */
const sink: { value: unknown } = { value: undefined };

export function keep(value: unknown): void {
  sink.value = value;
}

/**
 * Spreads delays over 10 s in a scrambled order, so the heap does real sift work. Never 0: a
 * timer due now fires as soon as it is scheduled.
 */
export function delayOf(i: number): number {
  return 1 + ((i * 7919) % 10_000);
}

/**
 * A scenario: its benchmark name, the function measured, and what that function returns. CodSpeed
 * awaits the function only when it is declared `async`.
 */
type Scenario = [name: string, run: () => number | Promise<number>, expected: number];

/**
 * Declares one test per group, each measuring its scenarios in turn. Each scenario's result is
 * checked once before it is measured, so a broken scenario fails instead of measuring nothing.
 */
export function defineScenarios(groups: Record<string, Scenario[]>): void {
  for (const [group, scenarios] of Object.entries(groups)) {
    test(group, async ({ bench }) => {
      for (const [name, run, expected] of scenarios) {
        expect(await run()).toBe(expected);
        await bench(name, run).run();
      }
    });
  }
}
