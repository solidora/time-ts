import { describe, expect, test } from "vite-plus/test";
import { testAll } from "@solidora/time-test-shared";
import { adapter } from "@solidora/time-adapter-moment";
import moment from "moment";
import { createTimeProvider as createSystemTimeProvider, type IClock } from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";

describe("adapter-moment", () => {
  testAll<moment.Moment>(adapter);
  describe("additional", () => {
    test("forcing access to deterministic localNow throws", () => {
      const sut = createDeterministicTimeProvider(adapter).asManual().create();
      expect(() => (sut.clock as unknown as IClock<Date>).localNow()).toThrow(
        "Operation not supported",
      );
    });
    test("forcing access to system localNow throws", () => {
      const sut = createSystemTimeProvider(adapter).asNative().create();
      expect(() => (sut.clock as unknown as IClock<Date>).localNow()).toThrow(
        "Operation not supported",
      );
    });
  });
});
