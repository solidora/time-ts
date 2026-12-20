import {
  createSequenceReader,
  type ISequenceReader,
  type SequenceExhaustionBehavior,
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

/** A clock that moves to the next time of an arranged sequence on each read. */
export class SequenceClock<TDate> implements IClockStrategy {
  readonly initialTime: EpochMilliseconds;
  readonly firesTimers = true;
  #reader: ISequenceReader<IClockStep>;
  /** The step read last, `undefined` before the first read; a repeat of it keeps the clock. */
  #lastStep: IClockStep | undefined;
  #pausedFromDepth: number;

  /**
   * @param times The times consumed one per read: a time, or a `{ time, as }` step.
   * @param library Converts each time to epoch milliseconds: the adapter's date library.
   * @param options When time pauses and what happens once every time was read.
   * @throws If a time is invalid, or a step flows or sleeps backward.
   */
  constructor(
    times: readonly TimeSequenceItem<TDate>[],
    library: { toTimestamp(time: string | number | TDate): EpochMilliseconds },
    {
      pausedFromDepth = Infinity,
      whenExhausted,
    }: ITimeSequenceOptions & {
      whenExhausted: SequenceExhaustionBehavior;
    },
  ) {
    const steps = toClockSteps(times, library, whenExhausted === "cycle");
    // steps is this clock's own array and createSequenceReader validates whenExhausted itself:
    // no declareSequence() copy and freeze on each provider creation.
    this.#reader = createSequenceReader("time", { values: steps, whenExhausted });
    this.initialTime = steps[0]?.time ?? (0 as EpochMilliseconds);
    this.#pausedFromDepth = pausedFromDepth;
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
