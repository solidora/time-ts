import { describe, expect, test } from "vite-plus/test";
import { testAll } from "@time-provider/test-shared";
import { adapter as systemAdapter } from "@time-provider/adapter-moment";
import { adapter as deterministicAdapter } from "@time-provider/adapter-moment/deterministic";
import moment from "moment";
import { createTimeProvider as createSystemTimeProvider, type IClock } from "@time-provider/core";
import { createTimeProvider as createDeterministicTimeProvider } from "@time-provider/core/deterministic";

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
