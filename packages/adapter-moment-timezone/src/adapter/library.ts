import {
  TimeInputValidator,
  toInstant,
  type EpochMilliseconds,
  type IDateLibrary,
  type TimezoneDefinition,
} from "@solidora/time";
import moment from "moment-timezone";
import { MomentTimezoneCalendarScheme } from "./calendar-scheme.ts";

/** Parses `time` as a moment; strings must be ISO 8601. */
function toMoment(time: string | number | moment.Moment): moment.Moment {
  TimeInputValidator.assertValid(time);
  const result = typeof time === "string" ? moment(time, moment.ISO_8601, true) : moment(time);
  if (!result.isValid()) {
    TimeInputValidator.throwInvalidTimeValue(time);
  }
  return result;
}

/** @throws If moment-timezone doesn't know `timezone`. */
function assertTimezone(timezone: TimezoneDefinition): void {
  if (!moment.tz.zone(timezone)) {
    TimeInputValidator.throwInvalidTimezone(timezone);
  }
}

const dates = {
  toTimestamp: (time: string | number | moment.Moment): EpochMilliseconds =>
    toInstant({ milliseconds: toMoment(time).valueOf() }),
  utcFromTimestamp: (timestamp: EpochMilliseconds): moment.Moment => moment(timestamp),
};

/** The moment-timezone library. */
export const library: IDateLibrary<moment.Moment> = {
  ...dates,
  utcNow: () => moment.utc(),
  localNow: (timezone) => {
    assertTimezone(timezone);
    return moment.utc().tz(timezone);
  },
  timestampNow: () => toInstant({ milliseconds: Date.now() }),
  localFromTimestamp: (timezone, timestamp) => {
    assertTimezone(timezone);
    return moment(timestamp).tz(timezone);
  },
  // moment's add() mutates: move a copy, so the given time stays as it was.
  addYears: (time, years) => time.clone().add({ years }),
  addMonths: (time, months) => time.clone().add({ months }),
  /** Resolves wall-clock times with moment-timezone's bundled tzdata. */
  calendarScheme: new MomentTimezoneCalendarScheme(dates),
};
