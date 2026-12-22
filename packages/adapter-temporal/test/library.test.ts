import { describe, expect, test } from "vite-plus/test";
import { library } from "../src/adapter/library.ts";

// Runs on the Node the monorepo requires, which ships Temporal.
describe("library", () => {
  describe("toTimestamp", () => {
    test.each([undefined, null, Number.NaN, "", "   "])(
      "throws the library's own error for %s",
      (time) => {
        expect(() => library.toTimestamp(time as never)).toThrow(
          `Invalid time value (value was '${String(time)}')`,
        );
      },
    );

    test("reads a ZonedDateTime's instant, whatever its timezone", () => {
      const time = Temporal.Instant.fromEpochMilliseconds(1234).toZonedDateTimeISO("Asia/Tokyo");
      expect(library.toTimestamp(time)).toBe(1234);
    });

    test("drops the fraction of a millisecond", () => {
      expect(library.toTimestamp(1234.7)).toBe(1234);
    });
  });
});
