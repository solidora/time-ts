import { describe, expect, test } from "vite-plus/test";
import { createTimeProvider, type IUtcOnlyAdapter } from "@solidora/time";
import {
  getBuilderFor,
  getDeterministicBuilderFor,
  testCreatedValue,
  testBuilder,
  testDefaultEpochTime,
} from "./helpers/testHelpers.ts";
import type { AnyAdapter } from "./helpers/runtimes.ts";

export function testRuntimeBuilders<TDate>(adapter: AnyAdapter<TDate>): void {
  describe("createTimeProvider", () => {
    test.each([undefined, null])(
      "throws when forcing an undefined adapter",
      (undefinedValue: unknown) => {
        expect(() => {
          createTimeProvider(undefinedValue as IUtcOnlyAdapter<Date>);
        }).toThrow();
      },
    );
  });

  describe("system", () => {
    testBuilder(adapter.supportsLocalTime, () => getBuilderFor(adapter).asNative());
    testCreatedValue(() => getBuilderFor(adapter).asNative().create());
  });

  describe("arranged, fixed", () => {
    testBuilder(adapter.supportsLocalTime, () =>
      getDeterministicBuilderFor(adapter).asArranged((arrange) => arrange.withFixedTime(0)),
    );
    testCreatedValue(() =>
      getDeterministicBuilderFor(adapter)
        .asArranged((arrange) => arrange.withFixedTime("2026-01-01T00:00Z"))
        .create(),
    );
    testDefaultEpochTime(() =>
      getDeterministicBuilderFor(adapter)
        .asArranged((arrange) => arrange.withFixedTime(0))
        .create(),
    );
  });

  describe("manual", () => {
    testBuilder(adapter.supportsLocalTime, () => getDeterministicBuilderFor(adapter).asManual());
    testCreatedValue(() =>
      getDeterministicBuilderFor(adapter)
        .asManual((manual) => manual.withInitialTime("2026-01-01T00:00Z"))
        .create(),
    );
    testDefaultEpochTime(() => getDeterministicBuilderFor(adapter).asManual().create());
  });

  describe("arranged, sequence", () => {
    testBuilder(adapter.supportsLocalTime, () =>
      getDeterministicBuilderFor(adapter).asArranged((arrange) =>
        arrange.withTimeSequence([0], { whenExhausted: "repeatLast" }),
      ),
    );
    testCreatedValue(() =>
      getDeterministicBuilderFor(adapter)
        .asArranged((arrange) =>
          arrange.withTimeSequence(["2026-01-01T00:00Z"], { whenExhausted: "repeatLast" }),
        )
        .create(),
    );
  });
}
