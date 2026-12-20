import {
  TimeInputValidator,
  toInstant,
  type EpochMilliseconds,
  type IDateLibrary,
} from "@solidora/time";
import { DateTime } from "luxon";

function asDateTime(time: DateTime<boolean>): DateTime<boolean> | undefined {
  // `isDateTime` also accepts a DateTime from another copy of luxon.
  return time instanceof DateTime || DateTime.isDateTime?.(time) ? time : undefined;
}

function parse(time: string | number | DateTime<boolean>): DateTime<boolean> | undefined {
  switch (typeof time) {
    case "number":
      return DateTime.fromMillis(time);
    case "string":
      return DateTime.fromISO(time, { zone: "UTC" });
    case "object":
      return asDateTime(time);
  }
}

/** Parses `time` as a luxon `DateTime`. */
function toDateTime(time: string | number | DateTime<boolean>): DateTime<boolean> {
  TimeInputValidator.assertValid(time);
  const result = parse(time);
  if (result === undefined || !result.isValid) {
    TimeInputValidator.throwInvalidTimeValue(time);
  }
  return result;
}

/** @throws If `result` is invalid because its timezone is unknown. */
function inValidZone(result: DateTime<boolean>, timezone: string): DateTime<boolean> {
  if (!result.isValid) {
    TimeInputValidator.throwInvalidTimezone(timezone);
  }
  return result;
}

/** The luxon library. */
export const library: IDateLibrary<DateTime> = {
  utcNow: () => DateTime.utc(),
  localNow: (timezone) => inValidZone(DateTime.utc().setZone(timezone), timezone),
  timestampNow: () => toInstant({ milliseconds: Date.now() }),
  utcFromTimestamp: (timestamp: EpochMilliseconds) => DateTime.fromMillis(timestamp),
  localFromTimestamp: (timezone, timestamp) =>
    inValidZone(DateTime.fromMillis(timestamp).setZone(timezone), timezone),
  toTimestamp: (time) => toInstant({ milliseconds: toDateTime(time).toMillis() }),
  addYears: (time, years) => time.plus({ years }),
  addMonths: (time, months) => time.plus({ months }),
};
