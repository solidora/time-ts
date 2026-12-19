import type { IAdapter, IDateLibrary, IUtcDateLibrary, IUtcOnlyAdapter } from "../types/types.ts";

const UTC_MEMBERS = [
  "utcNow",
  "timestampNow",
  "utcFromTimestamp",
  "toTimestamp",
  "addYears",
  "addMonths",
] as const;
const LOCAL_MEMBERS = ["localNow", "localFromTimestamp"] as const;

/** @throws {TypeError} If `library` lacks one of `members` as a function. */
function assertLibrary(library: object, members: readonly string[]): void {
  if (typeof library !== "object" || library === null) {
    throw new TypeError("The date library must be an object");
  }
  for (const member of members) {
    if (typeof (library as Record<string, unknown>)[member] !== "function") {
      throw new TypeError(`The date library must have a ${member}() function`);
    }
  }
}

/**
 * Makes an adapter for a timezone-aware date library, for `createTimeProvider.for()` from
 * `@solidora/time` and `@solidora/time/deterministic` alike.
 * @throws {TypeError} If a member of {@link IDateLibrary} other than `calendarScheme` is missing.
 */
export function defineAdapter<TDate>(library: IDateLibrary<TDate>): IAdapter<TDate> {
  assertLibrary(library, [...UTC_MEMBERS, ...LOCAL_MEMBERS]);
  return Object.freeze({ supportsLocalTime: true as const, library });
}

/**
 * Makes an adapter for a UTC-only date library, for `createTimeProvider.for()` from
 * `@solidora/time` and `@solidora/time/deterministic` alike.
 * @throws {TypeError} If a member of {@link IUtcDateLibrary} other than `calendarScheme` is missing.
 */
export function defineUtcOnlyAdapter<TDate>(
  library: IUtcDateLibrary<TDate>,
): IUtcOnlyAdapter<TDate> {
  assertLibrary(library, UTC_MEMBERS);
  return Object.freeze({ supportsLocalTime: false as const, library });
}
