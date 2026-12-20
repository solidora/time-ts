import {
  TimeInputValidator,
  toInstant,
  type EpochMilliseconds,
  type IUtcDateLibrary,
} from "@solidora/time";

/** Returns the number of days in `date`'s UTC month, for clamping month/year arithmetic. */
function daysInMonth(date: Date): number {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
}

/** Returns a copy of `time` moved by `years` and `months`, clamped to the shorter month. */
function addCalendar(time: Date, years: number, months: number): Date {
  const result = new Date(time.getTime());
  const day = result.getUTCDate();
  result.setUTCDate(1);
  result.setUTCFullYear(result.getUTCFullYear() + years, result.getUTCMonth() + months);
  result.setUTCDate(Math.min(day, daysInMonth(result)));
  return result;
}

/** Parses `time` as a native `Date`. */
function toUtcDate(time: string | number | Date): Date {
  TimeInputValidator.assertValid(time);
  const result = new Date(time);
  if (Number.isNaN(result.getTime())) {
    TimeInputValidator.throwInvalidTimeValue(time);
  }
  return result;
}

/** The native `Date` library: UTC only. */
export const library: IUtcDateLibrary<Date> = {
  utcNow: () => new Date(),
  timestampNow: () => toInstant({ milliseconds: Date.now() }),
  utcFromTimestamp: (timestamp: EpochMilliseconds) => new Date(timestamp),
  toTimestamp: (time) => toInstant({ milliseconds: toUtcDate(time).getTime() }),
  addYears: (time, years) => addCalendar(time, years, 0),
  addMonths: (time, months) => addCalendar(time, 0, months),
};
