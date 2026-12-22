import { type EpochMilliseconds, type IConverter, type IUtcOnlyConverter } from "@solidora/time";
import { describe, expect, test } from "vite-plus/test";

export function testConverter<TDate>(
  supportsLocalTime: boolean,
  createSut: () => IConverter<TDate> | IUtcOnlyConverter<TDate>,
  parseTimeToUtc: (initialValue: string | EpochMilliseconds | TDate) => TDate,
  parseTimeToLocal: (initialValue: string | EpochMilliseconds | TDate) => TDate,
): void {
  /*
    `roundtrip` stands in for a TDate sample in each `test.each` case list. The sample must
    be resolved lazily, inside the test body, rather than eagerly while building the case list.
    Otherwise a broken adapter (or a mutant) throwing there would crash the whole describe
    block during collection, silently skipping every case instead of failing just the one test.
   */
  const roundtrip = Symbol("roundtrip");
  type LocalCase = string | EpochMilliseconds | typeof roundtrip;
  const resolveLocal = (toParse: LocalCase): string | EpochMilliseconds | TDate =>
    toParse === roundtrip ? parseTimeToLocal("2026-01-01T00:00:00.000Z") : toParse;
  const resolveUtc = (toParse: LocalCase): string | EpochMilliseconds | TDate =>
    toParse === roundtrip ? parseTimeToUtc("2026-01-01T00:00:00.000Z") : toParse;

  const invalidTimes: (string | EpochMilliseconds | TDate)[] = [
    "not a valid iso timestamp string",
    "",
    "202B-01-01T00:00Z",
    "2026-0I-01T00:00Z",
    "2026-01-0IT00:00Z",
    "2026-01-01TOO:00Z",
    "2026-01-01T00:OOZ",
    Number("NaN") as EpochMilliseconds,
    undefined as unknown as EpochMilliseconds,
    null as unknown as EpochMilliseconds,
    undefined as unknown as string,
    null as unknown as string,
    undefined as unknown as TDate,
    null as unknown as TDate,
  ];
  // Issue #219: an ETA, or a manual clock moved by 0.5 ms, can fall between two milliseconds.
  const fractional = 1796461873021.4714 as EpochMilliseconds;
  const wholeSeconds = "2026-12-05T09:11:13";
  describe.skipIf(!supportsLocalTime)("convertToLocal", () => {
    test("accepts a fraction of a millisecond", () => {
      expect(() => (createSut() as IConverter<TDate>).convertToLocal(fractional)).not.toThrow();
    });
    test.each<LocalCase>(["2026-01-01T00:00Z", 100 as EpochMilliseconds, roundtrip])(
      "doesn't throw",
      (toParse) => {
        expect(() =>
          (createSut() as IConverter<TDate>).convertToLocal(resolveLocal(toParse)),
        ).not.toThrow();
      },
    );
    test.each<LocalCase>(["2026-01-01T00:00Z", 100 as EpochMilliseconds, roundtrip])(
      "returns a value",
      (toParse) => {
        const parsed = resolveLocal(toParse);
        expect((createSut() as IConverter<TDate>).convertToLocal(parsed)).not.toEqual(undefined);
        expect((createSut() as IConverter<TDate>).convertToLocal(parsed)).not.toEqual(null);
      },
    );
    test.each<LocalCase>(["2026-01-01T00:00Z", 100 as EpochMilliseconds, roundtrip])(
      "aligns with native TDate construction",
      (toParse) => {
        const parsed = resolveLocal(toParse);
        expect((createSut() as IConverter<TDate>).convertToLocal(parsed)).toEqual(
          parseTimeToLocal(parsed),
        );
      },
    );
    test.each(invalidTimes)(
      "throws on invalid time",
      (toParse: string | EpochMilliseconds | TDate) => {
        expect(() => {
          (createSut() as IConverter<TDate>).convertToLocal(toParse);
        }).toThrow();
      },
    );
  });
  describe("convertToUtc", () => {
    test("accepts a fraction of a millisecond", () => {
      expect(JSON.stringify(createSut().convertToUtc(fractional))).toContain(wholeSeconds);
    });
    test.each<LocalCase>(["2026-01-01T00:00Z", 100 as EpochMilliseconds, roundtrip])(
      "doesn't throw",
      (toParse) => {
        expect(() => createSut().convertToUtc(resolveUtc(toParse))).not.toThrow();
      },
    );
    test.each<LocalCase>(["2026-01-01T00:00Z", 100 as EpochMilliseconds, roundtrip])(
      "returns a value",
      (toParse) => {
        const parsed = resolveUtc(toParse);
        expect(createSut().convertToUtc(parsed)).not.toEqual(undefined);
        expect(createSut().convertToUtc(parsed)).not.toEqual(null);
      },
    );
    test.each<LocalCase>(["2026-01-01T00:00Z", 100 as EpochMilliseconds, roundtrip])(
      "aligns with native TDate construction",
      (toParse) => {
        const parsed = resolveUtc(toParse);
        expect(createSut().convertToUtc(parsed)).toEqual(parseTimeToUtc(parsed));
      },
    );
    test.each(invalidTimes)(
      "throws on invalid time",
      (toParse: string | EpochMilliseconds | TDate) => {
        expect(() => {
          createSut().convertToUtc(toParse);
        }).toThrow();
      },
    );
  });
}
