import {
  TimeInputValidator,
  toInstant,
  type EpochMilliseconds,
  type IDateLibrary,
} from "@solidora/time";

/** Drops fractions of a millisecond, as `Date` does: Temporal throws on them. */
function toTemporalInstant(milliseconds: number): Temporal.Instant {
  return Temporal.Instant.fromEpochMilliseconds(Math.trunc(milliseconds));
}

/** Parses `time` as a UTC `Temporal.ZonedDateTime`. */
function toUtcDate(time: string | number | Temporal.ZonedDateTime): Temporal.ZonedDateTime {
  TimeInputValidator.assertValid(time);
  if (typeof time === "number") {
    return toTemporalInstant(time).toZonedDateTimeISO("UTC");
  }
  return Temporal.Instant.from(
    typeof time === "string" ? time : time.toInstant(),
  ).toZonedDateTimeISO("UTC");
}

/** The Temporal library, with `Temporal.ZonedDateTime` dates. */
export const library: IDateLibrary<Temporal.ZonedDateTime> = {
  utcNow: () => Temporal.Now.zonedDateTimeISO("UTC"),
  localNow: (timezone) => Temporal.Now.zonedDateTimeISO(timezone),
  timestampNow: () =>
    toInstant({ milliseconds: Temporal.Now.zonedDateTimeISO("UTC").epochMilliseconds }),
  utcFromTimestamp: (timestamp: EpochMilliseconds) =>
    toTemporalInstant(timestamp).toZonedDateTimeISO("UTC"),
  localFromTimestamp: (timezone, timestamp) =>
    toTemporalInstant(timestamp).toZonedDateTimeISO(timezone),
  toTimestamp: (time) => toInstant({ milliseconds: toUtcDate(time).epochMilliseconds }),
  addYears: (time, years) => time.add({ years }),
  addMonths: (time, months) => time.add({ months }),
};
