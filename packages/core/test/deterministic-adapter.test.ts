import { describe, expect, test } from "vite-plus/test";
import {
  BaseDeterministicAdapter,
  BaseUtcOnlyDeterministicAdapter,
} from "../src/adapters/deterministic-adapter.ts";
import {
  type IDeterministicRuntime,
  type IUtcOnlyDeterministicRuntime,
  type IManualRuntime,
  type IUtcOnlyManualRuntime,
  type TimezoneDefinition,
  DEFAULT_MOVE_UNTIL_TIMERS_LIMIT,
} from "../src/types/types.ts";

class FakeRuntime {
  constructor(
    readonly localTimezone: TimezoneDefinition,
    readonly initialTime: unknown,
  ) {}
}

class FakeDeterministicAdapter extends BaseDeterministicAdapter<unknown> {
  protected readonly ManualRuntimeCtor = FakeRuntime as unknown as new (
    localTimezone: TimezoneDefinition,
    initialTime: unknown,
  ) => IManualRuntime<unknown>;
  protected readonly FixedRuntimeCtor = FakeRuntime as unknown as new (
    localTimezone: TimezoneDefinition,
    initialTime: unknown,
  ) => IDeterministicRuntime<unknown>;
  protected readonly SequentialRuntimeCtor = FakeRuntime as unknown as new (
    localTimezone: TimezoneDefinition,
    sequentialTimes: unknown[],
  ) => IDeterministicRuntime<unknown>;
}

class FakeUtcOnlyDeterministicAdapter extends BaseUtcOnlyDeterministicAdapter<unknown> {
  protected readonly ManualRuntimeCtor = FakeRuntime as unknown as new (
    localTimezone: TimezoneDefinition,
    initialTime: unknown,
  ) => IUtcOnlyManualRuntime<unknown>;
  protected readonly FixedRuntimeCtor = FakeRuntime as unknown as new (
    localTimezone: TimezoneDefinition,
    initialTime: unknown,
  ) => IUtcOnlyDeterministicRuntime<unknown>;
  protected readonly SequentialRuntimeCtor = FakeRuntime as unknown as new (
    localTimezone: TimezoneDefinition,
    sequentialTimes: unknown[],
  ) => IUtcOnlyDeterministicRuntime<unknown>;
}

describe("BaseUtcOnlyDeterministicAdapter", () => {
  test("does not support local time", () => {
    expect(new FakeUtcOnlyDeterministicAdapter().supportsLocalTime).toBe(false);
  });

  test.each([
    [
      "createManualRuntime",
      (adapter: FakeUtcOnlyDeterministicAdapter) =>
        adapter.createManualRuntime(0, DEFAULT_MOVE_UNTIL_TIMERS_LIMIT),
    ],
    [
      "createFixedRuntime",
      (adapter: FakeUtcOnlyDeterministicAdapter) => adapter.createFixedRuntime(0),
    ],
    [
      "createSequentialRuntime",
      (adapter: FakeUtcOnlyDeterministicAdapter) => adapter.createSequentialRuntime([{ time: 0 }]),
    ],
  ] as const)("%s pins the runtime to Etc/UTC", (_name, create) => {
    const runtime = create(new FakeUtcOnlyDeterministicAdapter());
    expect((runtime as unknown as FakeRuntime).localTimezone).toBe("Etc/UTC");
  });
});

describe("BaseDeterministicAdapter", () => {
  test("supports local time", () => {
    expect(new FakeDeterministicAdapter().supportsLocalTime).toBe(true);
  });
});
