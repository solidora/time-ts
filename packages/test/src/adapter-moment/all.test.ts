import { describe, expect, test } from "vite-plus/test";
import { testAll } from "@solidora/time-test-shared";
import { adapter as systemAdapter } from "@solidora/time-adapter-moment";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-moment/deterministic";
import moment from "moment";
import { createTimeProvider as createSystemTimeProvider, type IClock } from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";

describe("adapter-moment", () => {
  testAll<moment.Moment>(systemAdapter, deterministicAdapter);
  describe("additional", () => {
    test("forcing access to deterministic localNow throws", () => {
      const sut = createDeterministicTimeProvider.for(deterministicAdapter).asManual().create();
      expect(() => (sut.clock as unknown as IClock<Date>).localNow()).toThrow(
        "Operation not supported",
      );
    });
    test("forcing access to system localNow throws", () => {
      const sut = createSystemTimeProvider.for(systemAdapter).create();
      expect(() => (sut.clock as unknown as IClock<Date>).localNow()).toThrow(
        "Operation not supported",
      );
    });
  });
});
