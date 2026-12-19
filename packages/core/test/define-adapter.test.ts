import { describe, expect, test, vi } from "vite-plus/test";
import { createTimeProvider } from "../src/builders/system-builder.ts";
import { createDeterministicTimeProvider } from "../src/builders/deterministic-builder.ts";
import { defineAdapter, defineUtcOnlyAdapter } from "../src/adapters/define-adapter.ts";
import type { IDateLibrary } from "../src/types/types.ts";
import { numberLibrary } from "./number-library.ts";

const UTC_MEMBERS = [
  "utcNow",
  "timestampNow",
  "utcFromTimestamp",
  "toTimestamp",
  "addYears",
  "addMonths",
] as const;
const LOCAL_MEMBERS = ["localNow", "localFromTimestamp"] as const;

function without(member: string): IDateLibrary<number> {
  const { [member as keyof IDateLibrary<number>]: _, ...rest } = numberLibrary;
  return rest as IDateLibrary<number>;
}

describe("defineAdapter", () => {
  test("supports local time and keeps the library", () => {
    const adapter = defineAdapter(numberLibrary);
    expect(adapter.supportsLocalTime).toBe(true);
    expect(adapter.library).toBe(numberLibrary);
  });

  test("returns a frozen adapter", () => {
    expect(Object.isFrozen(defineAdapter(numberLibrary))).toBe(true);
  });

  test.each([...UTC_MEMBERS, ...LOCAL_MEMBERS])("throws when the library lacks %s()", (member) => {
    expect(() => defineAdapter(without(member))).toThrow(
      new TypeError(`The date library must have a ${member}() function`),
    );
  });

  test.each([undefined, null, 0])("throws when the library is %s", (library) => {
    expect(() => defineAdapter(library as never)).toThrow(
      new TypeError("The date library must be an object"),
    );
  });
});

describe("defineUtcOnlyAdapter", () => {
  test("does not support local time and keeps the library", () => {
    const adapter = defineUtcOnlyAdapter(numberLibrary);
    expect(adapter.supportsLocalTime).toBe(false);
    expect(adapter.library).toBe(numberLibrary);
  });

  test("returns a frozen adapter", () => {
    expect(Object.isFrozen(defineUtcOnlyAdapter(numberLibrary))).toBe(true);
  });

  test.each(UTC_MEMBERS)("throws when the library lacks %s()", (member) => {
    expect(() => defineUtcOnlyAdapter(without(member))).toThrow(
      new TypeError(`The date library must have a ${member}() function`),
    );
  });

  test.each(LOCAL_MEMBERS)("does not need %s()", (member) => {
    expect(() => defineUtcOnlyAdapter(without(member))).not.toThrow();
  });
});

describe("an adapter's library drives the providers", () => {
  const DAY = 24 * 60 * 60 * 1000;

  test("a system provider reads every clock from the library", () => {
    vi.useFakeTimers({ now: 1234 });
    try {
      const { clock } = createTimeProvider.for(defineAdapter(numberLibrary)).create();
      expect([clock.utcNow(), clock.localNow(), clock.timestampNow()]).toEqual([1234, 1234, 1234]);
    } finally {
      vi.useRealTimers();
    }
  });

  test.each([
    [{ years: 2 }, 2 * 365 * DAY],
    [{ months: 3 }, 3 * 30 * DAY],
  ])("a manual provider moves by %o with the library's calendar arithmetic", (spec, elapsed) => {
    const { clock } = createDeterministicTimeProvider
      .for(defineAdapter(numberLibrary))
      .asManual()
      .create();
    clock.moveBy(spec);
    expect(clock.utcNow()).toBe(elapsed);
  });
});
