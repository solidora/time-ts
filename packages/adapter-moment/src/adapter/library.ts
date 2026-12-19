import {
  TimeInputValidator,
  toInstant,
  type EpochMilliseconds,
  type IUtcDateLibrary,
} from "@solidora/time";
import moment from "moment";

/** Parses `time` as a moment; strings must be ISO 8601. */
function toMoment(time: string | number | moment.Moment): moment.Moment {
  TimeInputValidator.assertValid(time);
  const result = typeof time === "string" ? moment(time, moment.ISO_8601, true) : moment(time);
  if (!result.isValid()) {
    TimeInputValidator.throwInvalidTimeValue(time);
  }
  return result;
}

/** The Moment.js library: UTC only. */
export const library: IUtcDateLibrary<moment.Moment> = {
  utcNow: () => moment.utc(),
  timestampNow: () => toInstant({ milliseconds: Date.now() }),
  utcFromTimestamp: (timestamp: EpochMilliseconds) => moment(timestamp),
  toTimestamp: (time) => toInstant({ milliseconds: toMoment(time).valueOf() }),
  // moment's add() mutates: move a copy, so the given time stays as it was.
  addYears: (time, years) => time.clone().add({ years }),
  addMonths: (time, months) => time.clone().add({ months }),
};
