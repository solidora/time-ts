import { describe, expect, test } from "vite-plus/test";
import { testAll } from "@solidora/time-test-shared";
import { adapter } from "@solidora/time-adapter-dayjs";
import { Dayjs } from "dayjs";
import { createTimeProvider } from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";

describe("adapter-dayjs", () => {
  testAll<Dayjs>(adapter);
  describe("additionals", () => {
    describe("issue#125", () => {
      describe("convertToLocal", () => {
        test("throws the library's own error instead of leaking dayjs's raw timezone error (system)", () => {
          const sut = createTimeProvider(adapter).asNative().create();
          sut.clock.withTimezone("Not/A_Real_Zone");
          expect(() => {
            sut.converter.convertToLocal("2026-01-01T00:00:00.000Z");
          }).toThrow("Invalid timezone value (value was 'Not/A_Real_Zone')");
        });
        test("throws the library's own error instead of leaking dayjs's raw timezone error (deterministic)", () => {
          const sut = createDeterministicTimeProvider(adapter).asManual().create();
          sut.clock.withTimezone("Not/A_Real_Zone");
          expect(() => {
            sut.converter.convertToLocal("2026-01-01T00:00:00.000Z");
          }).toThrow("Invalid timezone value (value was 'Not/A_Real_Zone')");
        });
      });
    });
  });
});
