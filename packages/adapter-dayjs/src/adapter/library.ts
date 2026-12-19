import {
  TimeInputValidator,
  toInstant,
  type EpochMilliseconds,
  type IDateLibrary,
  type TimezoneDefinition,
} from "@solidora/time";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import timezone from "dayjs/plugin/timezone.js";
dayjs.extend(utc);
dayjs.extend(timezone);

/** Parses `time` as a Day.js date. */
function toDate(time: string | number | dayjs.Dayjs): dayjs.Dayjs {
  TimeInputValidator.assertValid(time);
  const result = dayjs(time);
  if (!result.isValid()) {
    TimeInputValidator.throwInvalidTimeValue(time);
  }
  return result;
}

/** @throws If `timezone` is unknown. */
function assertTimezone(timezone: TimezoneDefinition): void {
  try {
    new Intl.DateTimeFormat(undefined, { timeZone: timezone });
  } catch {
    TimeInputValidator.throwInvalidTimezone(timezone);
  }
}

/** The Day.js library, with its utc and timezone plugins. */
export const library: IDateLibrary<dayjs.Dayjs> = {
  utcNow: () => dayjs.utc(),
  localNow: (timezone) => dayjs().utc().tz(timezone),
  timestampNow: () => toInstant({ milliseconds: Date.now() }),
  utcFromTimestamp: (timestamp: EpochMilliseconds) => dayjs(timestamp),
  localFromTimestamp: (timezone, timestamp) => {
    assertTimezone(timezone);
    return dayjs(timestamp).tz(timezone);
  },
  toTimestamp: (time) => toInstant({ milliseconds: toDate(time).valueOf() }),
  addYears: (time, years) => time.add(years, "year"),
  addMonths: (time, months) => time.add(months, "month"),
};
