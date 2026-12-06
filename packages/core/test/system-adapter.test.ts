import { describe, expect, test } from "vite-plus/test";
import { BaseSystemAdapter, BaseUtcOnlySystemAdapter } from "@time-provider/core";
import type { IRuntime, IUtcOnlyRuntime, TimezoneDefinition } from "@time-provider/core";

class FakeRuntime {
  constructor(readonly localTimezone: TimezoneDefinition) {}
}

class FakeSystemAdapter extends BaseSystemAdapter<unknown> {
  protected readonly SystemRuntimeCtor = FakeRuntime as unknown as new (
    localTimezone: TimezoneDefinition,
  ) => IRuntime<unknown>;
}

class FakeUtcOnlySystemAdapter extends BaseUtcOnlySystemAdapter<unknown> {
  protected readonly SystemRuntimeCtor = FakeRuntime as unknown as new (
    localTimezone: TimezoneDefinition,
  ) => IUtcOnlyRuntime<unknown>;
}

describe("BaseSystemAdapter", () => {
  test("supports local time", () => {
    expect(new FakeSystemAdapter().supportsLocalTime).toBe(true);
  });

  test("createSystemRuntime instantiates the configured runtime constructor with the given timezone", () => {
    const runtime = new FakeSystemAdapter().createSystemRuntime("Pacific/Kiritimati");
    expect(runtime).toBeInstanceOf(FakeRuntime);
    expect((runtime as unknown as FakeRuntime).localTimezone).toBe("Pacific/Kiritimati");
  });
});

describe("BaseUtcOnlySystemAdapter", () => {
  test("does not support local time", () => {
    expect(new FakeUtcOnlySystemAdapter().supportsLocalTime).toBe(false);
  });

  test("createSystemRuntime instantiates the configured runtime constructor pinned to Etc/UTC", () => {
    const runtime = new FakeUtcOnlySystemAdapter().createSystemRuntime();
    expect(runtime).toBeInstanceOf(FakeRuntime);
    expect((runtime as unknown as FakeRuntime).localTimezone).toBe("Etc/UTC");
  });
});
