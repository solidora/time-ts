import { describe, expect, test } from "vite-plus/test";
import { testAll } from "@solidora/time-test-shared";
import { createTimeProvider } from "@solidora/time";
import { adapter as systemAdapter } from "@solidora/time-adapter-luxon";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-luxon/deterministic";
import { DateTime } from "luxon";

describe("adapter-luxon", () => {
  testAll<DateTime>(systemAdapter, deterministicAdapter);
  describe("additionals", () => {
    describe("convertToLocal", () => {
      test.each([null, undefined, {}, true, false])(
        "throws when forcing illegal objects",
        (illegal) => {
          const sut = createTimeProvider.for(systemAdapter).create();
          expect(() => {
            sut.converter.convertToLocal(illegal as string | number | DateTime<boolean>);
          }).toThrow(`Invalid time value (value was '${illegal as string}')`);
        },
      );
    });
    describe("convertToUtc", () => {
      test.each([null, undefined, {}, true, false])(
        "throws when forcing illegal objects",
        (illegal) => {
          const sut = createTimeProvider.for(systemAdapter).create();
          expect(() => {
            sut.converter.convertToUtc(illegal as string | number | DateTime<boolean>);
          }).toThrow(`Invalid time value (value was '${illegal as string}')`);
        },
      );
    });
    describe("convertToLocal", () => {
      describe("issue#127", () => {
        test("throws timezone-related error when the timezone is invalid", () => {
          const sut = createTimeProvider.for(systemAdapter).create();
          sut.clock.withTimezone("Not/A_Real_Zone");
          expect(() => {
            sut.converter.convertToLocal("2026-01-01T00:00:00.000Z");
          }).toThrow("Invalid timezone value (value was 'Not/A_Real_Zone')");
        });
      });
    });
  });
});
