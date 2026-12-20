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
});

describe("plugins", () => {
  test("utcNow returns a UTC-mode date, which needs the utc plugin", () => {
    expect(library.utcNow().isUTC()).toBe(true);
  });

  test("localFromTimestamp moves into the timezone, which needs the timezone plugin", () => {
    expect(library.localFromTimestamp("Asia/Tokyo", library.toTimestamp(0)).hour()).toBe(9);
  });
});
