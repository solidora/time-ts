import { describe, expect, test } from "vite-plus/test";
import type { ISystemAdapter, IUtcOnlySystemAdapter } from "@solidora/time";
import { createTimeProvider } from "@solidora/time";
import type {
  IDeterministicAdapter,
  IUtcOnlyDeterministicAdapter,
} from "@solidora/time/deterministic";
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

  describe("arranged, fixed", () => {
    testBuilder(deterministicAdapter.supportsLocalTime, () =>
      getDeterministicBuilderFor(deterministicAdapter).asArranged(),
    );
    testCreatedValue(() =>
      getDeterministicBuilderFor(deterministicAdapter)
        .asArranged()
        .withFixedTime("2026-01-01T00:00Z")
        .create(),
    );
    testDefaultEpochTime(() =>
      getDeterministicBuilderFor(deterministicAdapter).asArranged().create(),
    );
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

  describe("arranged, sequence", () => {
    testBuilder(deterministicAdapter.supportsLocalTime, () =>
      getDeterministicBuilderFor(deterministicAdapter)
        .asArranged()
        .withTimeSequence([0], { whenExhausted: "repeatLast" }),
    );
    testCreatedValue(() =>
      getDeterministicBuilderFor(deterministicAdapter)
        .asArranged()
        .withTimeSequence(["2026-01-01T00:00Z"], { whenExhausted: "repeatLast" })
        .create(),
    );
  });
}
