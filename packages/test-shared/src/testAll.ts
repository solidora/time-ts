import type { EpochMilliseconds } from "@solidora/time";
import { describe } from "vite-plus/test";
import { testSystemRuntime } from "./testSystemRuntime.ts";
import { testFixedRuntime } from "./testFixedRuntime.ts";
import { testManualRuntime } from "./testManualRuntime.ts";
import { testSequentialRuntime } from "./testSequentialRuntime.ts";
import { testTimeProvider } from "./testTimeProvider.ts";
import { testRuntimeBuilders } from "./testRuntimeBuilders.ts";
import { testCalendarSchemeDst } from "./helpers/testCalendarSchemeDst.ts";
import { getBuilderFor, getDeterministicBuilderFor } from "./helpers/testHelpers.ts";
import { runtimesFor, type AnyAdapter } from "./helpers/runtimes.ts";

export function testAll<TDate>(adapter: AnyAdapter<TDate>): void {
  const runtimes = runtimesFor(adapter);
  const throwInvalidOperation = function () {
    throw new Error("Invalid operation");
  };

  const parseTimeToUtc = (initialValue: string | number | TDate) =>
    adapter.supportsLocalTime
      ? runtimes
          .createSystemRuntime("Pacific/Kiritimati")
          .convertToUtc(initialValue as EpochMilliseconds)
      : runtimes.createSystemRuntime().convertToUtc(initialValue as EpochMilliseconds);
  const parseTimeToLocal = (initialValue: string | number | TDate) =>
    adapter.supportsLocalTime
      ? runtimes
          .createSystemRuntime("Pacific/Kiritimati")
          .convertToLocal(initialValue as EpochMilliseconds)
      : throwInvalidOperation();

  describe("Runtimes", () => {
    testSystemRuntime(adapter, parseTimeToUtc, parseTimeToLocal);
    testFixedRuntime(adapter, parseTimeToUtc, parseTimeToLocal);
    testManualRuntime(adapter, parseTimeToUtc, parseTimeToLocal);
    testSequentialRuntime(adapter, parseTimeToUtc, parseTimeToLocal);
  });

  describe("Calendar", () => {
    testCalendarSchemeDst(adapter.supportsLocalTime, () =>
      adapter.supportsLocalTime
        ? runtimes.createSystemRuntime("Europe/Paris").calendarScheme
        : throwInvalidOperation(),
    );
  });

  describe("RuntimeBuilders", () => {
    testRuntimeBuilders(adapter);
  });

  describe("TimeProviders", () => {
    describe("system", () => {
      testTimeProvider(() => getBuilderFor(adapter).asNative().create());
    });

    describe("arranged, fixed", () => {
      testTimeProvider(
        () =>
          getDeterministicBuilderFor(adapter)
            .asArranged((arrange) => arrange.withFixedTime("2026-01-01T00:00:00.000Z"))
            .create(),
        () => parseTimeToUtc("2026-01-01T00:00:00.000Z"),
      );
    });

    describe("manual", () => {
      testTimeProvider(
        () =>
          getDeterministicBuilderFor(adapter)
            .asManual((manual) => manual.withInitialTime("2026-01-01T00:00:00.000Z"))
            .create(),
        () => parseTimeToUtc("2026-01-01T00:00:00.000Z"),
      );
    });

    describe("arranged, sequence", () => {
      testTimeProvider(
        () =>
          getDeterministicBuilderFor(adapter)
            .asArranged((arrange) =>
              arrange.withTimeSequence(["2026-01-01T00:00:00.000Z"], {
                whenExhausted: "repeatLast",
              }),
            )
            .create(),
        () => parseTimeToUtc("2026-01-01T00:00:00.000Z"),
      );
    });
  });
}
