import { describe } from "vite-plus/test";
import { testSystemRuntime } from "./testSystemRuntime.ts";
import { testFixedRuntime } from "./testFixedRuntime.ts";
import { testManualRuntime } from "./testManualRuntime.ts";
import { testSequentialRuntime } from "./testSequentialRuntime.ts";
import { testTimeProvider } from "./testTimeProvider.ts";
import { testRuntimeBuilders } from "./testRuntimeBuilders.ts";
import { testCalendarSchemeDst } from "./helpers/testCalendarSchemeDst.ts";
import { getBuilderFor, getDeterministicBuilderFor } from "./helpers/testHelpers.ts";
import type { ISystemAdapter, IUtcOnlySystemAdapter } from "@time-provider/core";
import type {
  IDeterministicAdapter,
  IUtcOnlyDeterministicAdapter,
} from "@time-provider/core/deterministic";

export function testAll<TDate>(
  systemAdapter: ISystemAdapter<TDate> | IUtcOnlySystemAdapter<TDate>,
  deterministicAdapter: IDeterministicAdapter<TDate> | IUtcOnlyDeterministicAdapter<TDate>,
): void {
  const throwInvalidOperation = function () {
    throw new Error("Invalid operation");
  };

  const parseTimeToUtc = (initialValue: number | string | TDate) =>
    systemAdapter.supportsLocalTime
      ? systemAdapter.createSystemRuntime("Pacific/Kiritimati").convertToUtc(initialValue)
      : systemAdapter.createSystemRuntime().convertToUtc(initialValue);
  const parseTimeToLocal = (initialValue: number | string | TDate) =>
    systemAdapter.supportsLocalTime
      ? systemAdapter.createSystemRuntime("Pacific/Kiritimati").convertToLocal(initialValue)
      : throwInvalidOperation();

  describe("Runtimes", () => {
    testSystemRuntime(systemAdapter, parseTimeToUtc, parseTimeToLocal);
    testFixedRuntime(deterministicAdapter, parseTimeToUtc, parseTimeToLocal);
    testManualRuntime(deterministicAdapter, parseTimeToUtc, parseTimeToLocal);
    testSequentialRuntime(deterministicAdapter, parseTimeToUtc, parseTimeToLocal);
  });

  describe("Calendar", () => {
    testCalendarSchemeDst(systemAdapter.supportsLocalTime, () =>
      systemAdapter.supportsLocalTime
        ? systemAdapter.createSystemRuntime("Europe/Paris").calendarScheme
        : throwInvalidOperation(),
    );
  });

  describe("RuntimeBuilders", () => {
    testRuntimeBuilders(systemAdapter, deterministicAdapter);
  });

  describe("TimeProviders", () => {
    describe("system", () => {
      testTimeProvider(() => getBuilderFor(systemAdapter).create());
    });

    describe("fixed", () => {
      testTimeProvider(
        () =>
          getDeterministicBuilderFor(deterministicAdapter)
            .asFixed()
            .withFixedTime("2026-01-01T00:00:00.000Z")
            .create(),
        () => parseTimeToUtc("2026-01-01T00:00:00.000Z"),
      );
    });

    describe("manual", () => {
      testTimeProvider(
        () =>
          getDeterministicBuilderFor(deterministicAdapter)
            .asManual()
            .withInitialTime("2026-01-01T00:00:00.000Z")
            .create(),
        () => parseTimeToUtc("2026-01-01T00:00:00.000Z"),
      );
    });

    describe("sequential", () => {
      testTimeProvider(
        () =>
          getDeterministicBuilderFor(deterministicAdapter)
            .asSequential()
            .withSequentialTime("2026-01-01T00:00:00.000Z")
            .create(),
        () => parseTimeToUtc("2026-01-01T00:00:00.000Z"),
      );
    });
  });
}
