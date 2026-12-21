import {
  createSequenceReader,
  declareSequence,
  type ISequenceDeclaration,
  type ISequenceReader,
} from "@solidora/core";
import type {
  EpochMilliseconds,
  IMoveOptions,
  ITimeSequenceOptions,
  ITimeSequenceStep,
  MoveKind,
  TimeSequenceItem,
} from "../../types/types.ts";

/** A clock time, with how the clock reaches it. */
export interface IClockStep {
  readonly time: EpochMilliseconds;
  readonly as: MoveKind;
}

/** How a deterministic clock answers a read: one per mode, chosen once by the builder. */
export interface IClockStrategy {
  /** Where the clock starts. */
  readonly initialTime: EpochMilliseconds;
  /** Whether due timers fire when the clock moves: false for a fixed time. */
  readonly firesTimers: boolean;
  /**
   * The step the clock moves to on this read, or `undefined` to stay; absent when no read
   * ever moves the clock, which keeps those reads off the call.
   * @param callbackDepth How many due callbacks are running, nested.
   */
  nextRead?(callbackDepth: number): IClockStep | undefined;
}

/** A clock that reads stay at: a fixed time, or a manual clock that only moves when told. */
export class StayingClock implements IClockStrategy {
  readonly initialTime: EpochMilliseconds;
  readonly firesTimers: boolean;

  constructor(initialTime: EpochMilliseconds, firesTimers: boolean) {
    this.initialTime = initialTime;
    this.firesTimers = firesTimers;
  }
}

function isSequenceStep<TDate>(item: TimeSequenceItem<TDate>): item is ITimeSequenceStep<TDate> {
  // A plain object is a step; a date-library value (a class instance) is a time.
  return (
    typeof item === "object" && item !== null && Object.getPrototypeOf(item) === Object.prototype
  );
}

/**
 * Fills in how the clock reaches `current` from `previous`.
 * @throws If `current` flows or sleeps backward.
 */
function settleMove(
  current: { time: number; as: IMoveOptions["as"] },
  previous: { time: number },
): void {
  const backward = current.time < previous.time;
  if (current.as === undefined) {
    current.as = backward ? "snap" : "flow";
  } else if (backward && current.as !== "snap") {
    throw new Error(`A clock can't ${current.as} backward. Use { as: "snap" }`);
  }
}

/**
 * Converts `times` to clock steps, filling in how the clock reaches each one.
 * @throws If a time is invalid, or a step flows or sleeps backward.
 */
function toClockSteps<TDate>(
  times: readonly TimeSequenceItem<TDate>[],
  library: { toTimestamp(time: string | number | TDate): EpochMilliseconds },
  cycles: boolean,
): IClockStep[] {
  const steps = times.map((item) =>
    isSequenceStep(item)
      ? { time: library.toTimestamp(item.time), as: item.as }
      : { time: library.toTimestamp(item), as: undefined },
  );
  for (let i = 1; i < steps.length; i++) settleMove(steps[i], steps[i - 1]);
  // Starting over moves from the last time back to the first one.
  if (cycles && steps.length > 0) settleMove(steps[0], steps.at(-1)!);
  return steps as IClockStep[];
}

/** A declared time sequence: timestamps only, so any number of clocks can share it. */
export interface ITimeSequenceDeclaration extends ISequenceDeclaration<IClockStep> {
  readonly pausedFromDepth: number;
}

function validatePausedFromDepth(depth: number): void {
  if (depth !== Infinity && !(Number.isInteger(depth) && depth >= 1)) {
    throw new RangeError(`Invalid pausedFromDepth: ${depth}`);
  }
}

/**
 * Declares a time sequence, converting its times at once: changing a given date or step later
 * changes nothing.
 * @param times The times consumed one per read: a time, or a `{ time, as }` step.
 * @param library Converts each time to epoch milliseconds: the adapter's date library.
 * @param options When time pauses and what happens once every time was read.
 * @throws {RangeError} If `times` is empty while cycling or repeating, or `pausedFromDepth` is neither a positive integer nor `Infinity`.
 * @throws {TypeError} If `whenExhausted` is unknown.
 * @throws If a time is invalid, or a step flows or sleeps backward.
 */
export function declareTimeSequence<TDate>(
  times: readonly TimeSequenceItem<TDate>[],
  library: { toTimestamp(time: string | number | TDate): EpochMilliseconds },
  options?: ITimeSequenceOptions,
): ITimeSequenceDeclaration {
  const { values, whenExhausted } = declareSequence("time", times, options);
  const pausedFromDepth = options?.pausedFromDepth ?? Infinity;
  validatePausedFromDepth(pausedFromDepth);
  return {
    values: toClockSteps(values, library, whenExhausted === "cycle"),
    whenExhausted,
    pausedFromDepth,
  };
}

/** A clock that moves to the next time of an arranged sequence on each read. */
export class SequenceClock implements IClockStrategy {
  readonly initialTime: EpochMilliseconds;
  readonly firesTimers = true;
  #reader: ISequenceReader<IClockStep>;
  /** The step read last, `undefined` before the first read; a repeat of it keeps the clock. */
  #lastStep: IClockStep | undefined;
  #pausedFromDepth: number;

  constructor(sequence: ITimeSequenceDeclaration) {
    this.#reader = createSequenceReader("time", sequence);
    this.initialTime = sequence.values[0]?.time ?? (0 as EpochMilliseconds);
    this.#pausedFromDepth = sequence.pausedFromDepth;
  }

  nextRead(callbackDepth: number): IClockStep | undefined {
    if (this.#lastStep === undefined) {
      // The first read returns the first time, where the clock already is.
      this.#lastStep = this.#reader.readNext();
      return undefined;
    }
    if (callbackDepth >= this.#pausedFromDepth) return undefined;
    const step = this.#reader.readNext();
    // "repeatLast" hands back the last step itself: the clock stays.
    if (step === this.#lastStep) return undefined;
    this.#lastStep = step;
    return step;
  }
}
