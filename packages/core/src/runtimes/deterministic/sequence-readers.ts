import type { MoveKind, SequenceEnd } from "../../types/types.ts";

/** A sequence time, with how the clock reaches it. */
export interface ISequenceStep {
  readonly time: number;
  readonly as: MoveKind;
}

/** Hands out a sequence's times, one per clock read; chosen once from `whenExhausted`. */
export interface ISequenceReader {
  /** Called on the first clock read, which returns the first time without moving. */
  readFirst(): void;
  /** The time the next clock read moves to, or `undefined` to stay. */
  readNext(): ISequenceStep | undefined;
}

/** The options of a single-time sequence that keeps its time: shared, so no clock allocates them. */
export const REPEAT_LAST: { readonly whenExhausted: "repeatLast" } = Object.freeze({
  whenExhausted: "repeatLast",
});

function exhausted(length: number): RangeError {
  return new RangeError(
    `The time sequence has no value left after ${length} calls; ` +
      `pass { whenExhausted: "cycle" } or { whenExhausted: "repeatLast" } to keep going`,
  );
}

/** A sequence of at most one time that never moves: fixed and manual clocks, among others. */
const STAYING_READER: ISequenceReader = Object.freeze({
  readFirst(): void {},
  readNext(): undefined {
    return undefined;
  },
});

/** Throws on the read after the last time. */
class ThrowingSequenceReader implements ISequenceReader {
  readonly #steps: readonly ISequenceStep[];
  #index = 0;

  constructor(steps: readonly ISequenceStep[]) {
    this.#steps = steps;
  }

  readFirst(): void {
    if (this.#steps.length === 0) throw exhausted(0);
  }

  readNext(): ISequenceStep {
    if (this.#index < this.#steps.length - 1) return this.#steps[++this.#index];
    throw exhausted(this.#steps.length);
  }
}

/** Keeps the last time once every time was read. */
class RepeatLastSequenceReader implements ISequenceReader {
  readonly #steps: readonly ISequenceStep[];
  #index = 0;

  constructor(steps: readonly ISequenceStep[]) {
    this.#steps = steps;
  }

  readFirst(): void {}

  readNext(): ISequenceStep | undefined {
    return this.#index < this.#steps.length - 1 ? this.#steps[++this.#index] : undefined;
  }
}

/** Starts over from the first time once every time was read. */
class CyclingSequenceReader implements ISequenceReader {
  readonly #steps: readonly ISequenceStep[];
  #index = 0;

  constructor(steps: readonly ISequenceStep[]) {
    this.#steps = steps;
  }

  readFirst(): void {}

  readNext(): ISequenceStep {
    this.#index = this.#index < this.#steps.length - 1 ? this.#index + 1 : 0;
    return this.#steps[this.#index];
  }
}

const READER_FACTORIES: Readonly<
  Record<SequenceEnd, (steps: readonly ISequenceStep[]) => ISequenceReader>
> = {
  throw: (steps) => new ThrowingSequenceReader(steps),
  cycle: (steps) => {
    if (steps.length === 0) {
      throw new RangeError(`An empty time sequence can't use whenExhausted "cycle"`);
    }
    return steps.length === 1 ? STAYING_READER : new CyclingSequenceReader(steps);
  },
  repeatLast: (steps) => (steps.length <= 1 ? STAYING_READER : new RepeatLastSequenceReader(steps)),
};

/**
 * Creates the reader for `whenExhausted`.
 * @throws {RangeError} If `steps` is empty while `whenExhausted` is `"cycle"`.
 */
export function createSequenceReader(
  steps: readonly ISequenceStep[],
  whenExhausted: SequenceEnd,
): ISequenceReader {
  return READER_FACTORIES[whenExhausted](steps);
}
