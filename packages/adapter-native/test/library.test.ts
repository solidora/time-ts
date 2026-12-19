import { describe, expect, test } from "vite-plus/test";
import { library } from "../src/adapter/library.ts";

describe("library", () => {
  describe("toTimestamp", () => {
    test("throws when the parsed date is invalid", () => {
      expect(() => library.toTimestamp("not a valid iso timestamp string")).toThrow(
        "Invalid time value",
      );
    });
  });

  describe.each([
    ["addMonths", (time: Date) => library.addMonths(time, 1)],
    ["addYears", (time: Date) => library.addYears(time, 1)],
  ] as const)("%s", (_name, add) => {
    test("returns a new date, leaving the given one as it was", () => {
      const time = new Date("2024-01-31T00:30:00.000Z");
      const result = add(time);
      expect(result).not.toBe(time);
      expect(time.toISOString()).toBe("2024-01-31T00:30:00.000Z");
    });
  });

  test("addYears clamps Feb 29 to Feb 28", () => {
    expect(library.addYears(new Date("2024-02-29T12:00:00.000Z"), 1).toISOString()).toBe(
      "2025-02-28T12:00:00.000Z",
    );
  });

  test("addMonths clamps to the shorter month", () => {
    expect(library.addMonths(new Date("2024-01-31T12:00:00.000Z"), 1).toISOString()).toBe(
      "2024-02-29T12:00:00.000Z",
    );
  });
});
