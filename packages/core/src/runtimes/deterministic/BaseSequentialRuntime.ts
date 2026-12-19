import { createSequenceReader, type ISequenceReader } from "@solidora/core";
import type {
  EpochMilliseconds,
  IMoveOptions,
  ITimeSequenceOptions,
  ITimeSequenceStep,
  TimeSequenceItem,
  TimezoneDefinition,
  MoveKind,
  MonotonicKind,
} from "../../types/types.ts";
import type { AnyDateLibrary } from "../runtime-base.ts";
import { BaseDeterministicRuntime } from "./BaseDeterministicRuntime.ts";

/** A sequence time, with how the clock reaches it. */
interface ISequenceStep {
  readonly time: number;
  readonly as: MoveKind;
}

function isSequenceStep<TDate>(item: TimeSequenceItem<TDate>): item is ITimeSequenceStep<TDate> {
  // A plain object is a step; a date-library value (a class instance) is a time.
  return (
    typeof item === "object" && item !== null && Object.getPrototypeOf(item) === Object.prototype
  );
}

/** The options of a single-time sequence that keeps its time: shared, so no clock allocates them. */
export const REPEAT_LAST: { readonly whenExhausted: "repeatLast" } = Object.freeze({
  whenExhausted: "repeatLast",
});

const DEFAULT_MONOTONIC: Record<MoveKind, MonotonicKind> = {
  flow: "running",
  sleep: "running",
  snap: "paused",
};

/** Base class for deterministic sequential runtimes. */

export class BaseSequentialRuntime<TDate> extends BaseDeterministicRuntime<TDate> {
  /** The clock time: the last time read, or where a move or a due callback left it. */
  #now: number;
  #reader: ISequenceReader<ISequenceStep>;
  /** The step read last, `undefined` before the first clock read; a repeat of it keeps the clock. */
  #lastStep: ISequenceStep | undefined;
  #pausedFromDepth: number;

  /**
   * @param localTimezone The runtime timezone.
   * @param times The times consumed one per clock read: a time, or a `{ time, as }` step.
   * @param library The adapter's date library.
   * @param options When time pauses and what happens once every timestamp was read.
   */
  constructor(
    localTimezone: TimezoneDefinition,
    times: readonly TimeSequenceItem<TDate>[],
    library: AnyDateLibrary<TDate>,
    { pausedFromDepth = Infinity, whenExhausted = "throw" }: ITimeSequenceOptions = {},
  ) {
    super(localTimezone, library);
    this.#pausedFromDepth = pausedFromDepth;
    const steps = this.initializeSteps(times, whenExhausted === "cycle");
    // steps is this runtime's own array and createSequenceReader validates whenExhausted itself:
    // no declareSequence() copy and freeze on each provider creation.
    this.#reader = createSequenceReader("time", { values: steps, whenExhausted });
    this.#now = steps.length > 0 ? steps[0].time : 0;
    this.startMonotonicClock();
  }

  private initializeSteps(
    times: readonly TimeSequenceItem<TDate>[],
    cycles: boolean,
  ): ISequenceStep[] {
    const steps: { time: number; as: IMoveOptions["as"] }[] = times.map((item) =>
      isSequenceStep(item)
        ? { time: this.convertToEpochTimestampImpl(item.time), as: item.as }
        : { time: this.convertToEpochTimestampImpl(item), as: undefined },
    );

    for (let i = 1; i < steps.length; i++) {
      this.validateSequentialMove(steps[i], steps[i - 1]);
    }
    // Starting over moves from the last time back to the first one.
    if (cycles && steps.length > 0) this.validateSequentialMove(steps[0], steps[steps.length - 1]);

    return steps as ISequenceStep[];
  }

  private validateSequentialMove(
    current: { time: number; as: IMoveOptions["as"] },
    previous: { time: number; as: IMoveOptions["as"] },
  ): void {
    const backward = current.time < previous.time;

    if (current.as === undefined) {
      current.as = backward ? "snap" : "flow";
      return;
    }

    if (backward && current.as !== "snap") {
      throw new Error(`A clock can't ${current.as} backward. Use { as: "snap" }`);
    }
  }

  localNowImpl(): TDate {
    this.consumeNextSequentialMove();
    this.mayRunDueCallbacks();
    // Already a validated epoch-milliseconds value (see timestampNowImpl below) - no need to
    // round-trip it back through toInstant()'s spec-object validation.
    return this.localFromTimestamp(this.localTimezone, this.#now as EpochMilliseconds);
  }

  utcNowImpl(): TDate {
    this.consumeNextSequentialMove();
    this.mayRunDueCallbacks();
    return this.utcFromTimestamp(this.#now as EpochMilliseconds);
  }

  /** Returns the current sequence value without consuming it or running callbacks. */
  timestampNowImpl(): EpochMilliseconds {
    // #now only ever holds validated epoch-milliseconds values (populated via
    // convertToEpochTimestampImpl, which itself validates) - no need to re-validate them here by
    // round-tripping through toInstant()'s spec-object form.
    return this.#now as EpochMilliseconds;
  }

  private consumeNextSequentialMove(): void {
    if (this.#lastStep === undefined) {
      // The first read returns the first time, where the clock already is.
      this.#lastStep = this.#reader.readNext();
    } else if (this.callbackDepth < this.#pausedFromDepth) {
      const step = this.#reader.readNext();
      // "repeatLast" hands back the last step itself: the clock stays.
      if (step !== this.#lastStep) {
        this.#lastStep = step;
        this.moveClockWithOptions(
          step.time as EpochMilliseconds,
          step.as,
          DEFAULT_MONOTONIC[step.as],
        );
      }
    }
  }

  /**
   * Moves the clock to `targetTimestamp`.
   * @throws If the options are invalid or conflict, or a flow or sleep goes backward.
   */
  protected moveClock(targetTimestamp: EpochMilliseconds, options?: IMoveOptions): this {
    const as = options?.as ?? "flow";
    const monotonic = options?.monotonic ?? DEFAULT_MONOTONIC[as];

    return this.moveClockWithOptions(targetTimestamp, as, monotonic);
  }

  private moveClockWithOptions(
    targetTimestamp: EpochMilliseconds,
    as: MoveKind,
    monotonic: MonotonicKind,
  ): this {
    this.assertValidMoveOptions(as, monotonic);
    const delta = targetTimestamp - this.timestampNow();
    this.assertMoveIsAllowed(as, delta);

    this.applyMove(targetTimestamp, as, monotonic, delta);
    return this;
  }

  private assertMoveIsAllowed(as: MoveKind, delta: number): void {
    if (delta < 0 && as !== "snap") {
      throw new Error(`A clock can't ${as} backward. Use { as: "snap" }`);
    }
  }

  private assertValidMoveOptions(as: MoveKind, monotonic: MonotonicKind): void {
    if (!this.isValidMonotonic(as, monotonic)) {
      throw new Error(`Invalid move options (as: '${as}', monotonic: '${monotonic}')`);
    }
  }

  private applyMove(
    targetTimestamp: EpochMilliseconds,
    as: MoveKind,
    monotonic: MonotonicKind,
    delta: number,
  ): void {
    if (as === "flow") {
      this.flowTo(targetTimestamp);
      return;
    }

    if (monotonic === "paused") this.snapWallClockTime(delta);

    this.#now = targetTimestamp;
    this.mayRunDueCallbacks(true);
  }

  private isValidMonotonic(as: MoveKind, monotonic: MonotonicKind): boolean {
    switch (as) {
      case "flow":
        return monotonic === "running";
      case "sleep":
        return true;
      case "snap":
        return monotonic === "paused";
    }
  }

  /** Moves the clock to `targetTimestamp`, firing each due callback at its due time. */
  protected flowTo(targetTimestamp: EpochMilliseconds): void {
    // Each due callback must see its own due time, or a self-rescheduling chain fires once per move.
    let lastSet = this.#now;
    this.drainDueAdvancing(targetTimestamp, (runAt) => {
      this.#now = lastSet = runAt;
    });
    if (this.#now === lastSet) this.#now = targetTimestamp;
  }
}
