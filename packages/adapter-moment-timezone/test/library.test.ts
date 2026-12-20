import { describe, expect, test } from "vite-plus/test";
import moment from "moment-timezone";
import { library } from "../src/adapter/library.ts";

describe("library", () => {
  describe("toTimestamp", () => {
    test("throws when the parsed date is invalid", () => {
      expect(() => library.toTimestamp("not a valid iso timestamp string")).toThrow(
        "Invalid time value",
      );
    });

    test("rejects a non-ISO-8601 string even though moment could parse it loosely", () => {
      expect(() => library.toTimestamp("01/02/2026")).toThrow("Invalid time value");
    });
  });

  test.each([
    ["addMonths", (time: moment.Moment) => library.addMonths(time, 1)],
    ["addYears", (time: moment.Moment) => library.addYears(time, 1)],
  ] as const)("%s leaves the given time as it was", (_name, add) => {
    const time = moment.utc("2024-01-31T00:30:00.000Z");
    add(time);
    expect(time.toISOString()).toBe("2024-01-31T00:30:00.000Z");
  });
});
