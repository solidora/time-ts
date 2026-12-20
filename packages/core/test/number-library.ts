import { toInstant } from "../src/helpers/branded-types.ts";
import type { IDateLibrary } from "../src/types/types.ts";

const DAY = 24 * 60 * 60 * 1000;

/** A date library whose dates are plain epoch milliseconds, the same in every timezone. */
export const numberLibrary: IDateLibrary<number> = {
  utcNow: () => Date.now(),
  localNow: () => Date.now(),
  timestampNow: () => toInstant({ milliseconds: Date.now() }),
  utcFromTimestamp: (timestamp) => timestamp,
  localFromTimestamp: (_timezone, timestamp) => timestamp,
  toTimestamp: (time) => toInstant({ milliseconds: Number(time) }),
  addYears: (time, years) => time + years * 365 * DAY,
  addMonths: (time, months) => time + months * 30 * DAY,
};
