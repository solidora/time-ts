import { describe, expect, test } from "vite-plus/test";
import type { ISystemAdapter, IUtcOnlySystemAdapter } from "@time-provider/core";
import { createTimeProvider } from "@time-provider/core";
import type {
  IDeterministicAdapter,
  IUtcOnlyDeterministicAdapter,
} from "@time-provider/core/deterministic";
import {
  getBuilderFor,
  getDeterministicBuilderFor,
  testCreatedValue,
  testBuilder,
  testDefaultEpochTime,
} from "./helpers/testHelpers.ts";

export function testRuntimeBuilders<TDate>(
  systemAdapter: ISystemAdapter<TDate> | IUtcOnlySystemAdapter<TDate>,
  deterministicAdapter: IDeterministicAdapter<TDate> | IUtcOnlyDeterministicAdapter<TDate>,
): void {
  describe("for", () => {
    test.each([undefined, null])(
      "throws when forcing an undefined adapter",
      (undefinedValue: unknown) => {
        expect(() => {
          createTimeProvider.for(undefinedValue as IUtcOnlySystemAdapter<Date>);
        }).toThrow();
      },
    );
  });

  describe("system", () => {
    testBuilder(systemAdapter.supportsLocalTime, () => getBuilderFor(systemAdapter));
    testCreatedValue(() => getBuilderFor(systemAdapter).create());
  });

  describe("fixed", () => {
    testBuilder(deterministicAdapter.supportsLocalTime, () =>
      getDeterministicBuilderFor(deterministicAdapter).asFixed(),
    );
    testCreatedValue(() =>
      getDeterministicBuilderFor(deterministicAdapter)
        .asFixed()
        .withFixedTime("2026-01-01T00:00Z")
        .create(),
    );
    testDefaultEpochTime(() => getDeterministicBuilderFor(deterministicAdapter).asFixed().create());
  });

  describe("manual", () => {
    testBuilder(deterministicAdapter.supportsLocalTime, () =>
      getDeterministicBuilderFor(deterministicAdapter).asManual(),
    );
    testCreatedValue(() =>
      getDeterministicBuilderFor(deterministicAdapter)
        .asManual()
        .withInitialTime("2026-01-01T00:00Z")
        .create(),
    );
    testDefaultEpochTime(() =>
      getDeterministicBuilderFor(deterministicAdapter).asManual().create(),
    );
  });

  describe("sequential", () => {
    testBuilder(deterministicAdapter.supportsLocalTime, () =>
      getDeterministicBuilderFor(deterministicAdapter).asSequential(),
    );
    testCreatedValue(() =>
      getDeterministicBuilderFor(deterministicAdapter)
        .asSequential()
        .withSequentialTime("2026-01-01T00:00Z")
        .create(),
    );
    testDefaultEpochTime(() =>
      getDeterministicBuilderFor(deterministicAdapter).asSequential().create(),
    );
  });
}
