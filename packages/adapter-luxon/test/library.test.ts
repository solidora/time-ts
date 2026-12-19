import { createRequire } from "node:module";
import { describe, expect, test } from "vite-plus/test";
import type { DateTime } from "luxon";
import { library } from "../src/adapter/library.ts";

describe("library", () => {
  describe("toTimestamp", () => {
    test("parses a zoneless ISO string as UTC, not the host's default zone", () => {
      expect(library.toTimestamp("2026-06-15T10:30:00")).toBe(Date.UTC(2026, 5, 15, 10, 30));
    });

    test("accepts a DateTime from luxon's CJS build", () => {
      const cjsLuxon = createRequire(import.meta.url)("luxon") as typeof import("luxon");
      const time = cjsLuxon.DateTime.fromISO("2026-06-15T10:30:00Z");
      expect(library.toTimestamp(time)).toBe(time.toMillis());
    });

    test("throws when given a non-DateTime object that merely looks valid", () => {
      const fakeDateTimeLike = { isValid: true } as unknown as DateTime<boolean>;
      expect(() => library.toTimestamp(fakeDateTimeLike)).toThrow("Invalid time value");
    });
  });
});

describe("toTimestamp of an unparsable string", () => {
  test("throws the library's own error", () => {
    expect(() => library.toTimestamp("not a time")).toThrow(
      "Invalid time value (value was 'not a time')",
    );
  });
});
