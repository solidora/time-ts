import { describe, expect, test } from "vite-plus/test";
import { toInstant } from "../src/helpers/branded-types.ts";
import { TimeInputValidator } from "../src/runtimes/runtime-base.ts";
import {
  declareTimeSequence,
  SequenceClock,
} from "../src/runtimes/deterministic/clock-strategies.ts";

/** Converts like a real adapter: rejects a missing time instead of reading it as NaN. */
const validating = {
  toTimestamp: (time: string | number) => {
    TimeInputValidator.assertValid(time);
    return toInstant({ milliseconds: Number(time) });
  },
};

describe("SequenceClock", () => {
  test("only checks the move back to the first time when the sequence cycles", () => {
    const times = [{ time: 0, as: "sleep" as const }, 10];
    expect(() => declareTimeSequence(times, validating, { whenExhausted: "throw" })).not.toThrow();
    expect(() => declareTimeSequence(times, validating, { whenExhausted: "cycle" })).toThrow(
      'A clock can\'t sleep backward. Use { as: "snap" }',
    );
  });

  test("rejects an empty cycling sequence", () => {
    expect(() => declareTimeSequence([], validating, { whenExhausted: "cycle" })).toThrow(
      RangeError,
    );
  });

  test("reads a plain number as a time, not as a step", () => {
    const clock = new SequenceClock(declareTimeSequence([5, 7], validating));
    expect(clock.initialTime).toBe(5);
    clock.nextRead(0);
    expect(clock.nextRead(0)).toEqual({ time: 7, as: "flow" });
  });

  test("rejects a null time with the adapter's own error", () => {
    expect(() => declareTimeSequence([null as unknown as number], validating)).toThrow(
      "Invalid time value (value was 'null')",
    );
  });

  test("stays put while callbacks run deeper than pausedFromDepth", () => {
    const clock = new SequenceClock(
      declareTimeSequence([0, 1, 2], validating, { pausedFromDepth: 1 }),
    );
    clock.nextRead(0);
    expect(clock.nextRead(2)).toBeUndefined();
    expect(clock.nextRead(0)).toEqual({ time: 1, as: "flow" });
  });
});
