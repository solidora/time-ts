import type {
  EpochMilliseconds,
  IMoveOptions,
  TimezoneDefinition,
  MoveKind,
  MonotonicKind,
} from "../../types/types.ts";
import type { AnyDateLibrary } from "../runtime-base.ts";
import { BaseDeterministicRuntime } from "./BaseDeterministicRuntime.ts";
import type { IClockStrategy } from "./clock-strategies.ts";

const DEFAULT_MONOTONIC: Record<MoveKind, MonotonicKind> = {
  flow: "running",
  sleep: "running",
  snap: "paused",
};

/** A deterministic runtime: its clock strategy says whether and where a read moves the clock. */
export class DeterministicRuntime<TDate> extends BaseDeterministicRuntime<TDate> {
  /** The clock time: the last time read, or where a move or a due callback left it. */
  #now: number;
  /** The strategy, when a read can move the clock; a read skips it otherwise (the hot path). */
  #strategy: Required<IClockStrategy> | undefined;

  /**
   * @param localTimezone The runtime timezone.
   * @param library The adapter's date library.
   * @param strategy How the clock answers a read.
   */
  constructor(
    localTimezone: TimezoneDefinition,
    library: AnyDateLibrary<TDate>,
    strategy: IClockStrategy,
  ) {
    super(localTimezone, library);
    this.#strategy =
      strategy.nextRead === undefined ? undefined : (strategy as Required<IClockStrategy>);
    this.#now = strategy.initialTime;
    // A fixed clock never moves, so scheduled callbacks are never due - see ITimers.
    // Microtasks aren't time-driven, so they still run - see mayRunDueCallbacks's own checkpoint.
    if (!strategy.firesTimers) this.disableDueDraining();
    this.startMonotonicClock();
  }

  localNow(): TDate {
    this.#read();
    this.mayRunDueCallbacks();
    // Already a validated epoch-milliseconds value: no round trip through toInstant().
    return this.localFromTimestamp(this.localTimezone, this.#now as EpochMilliseconds);
  }

  utcNow(): TDate {
    this.#read();
    this.mayRunDueCallbacks();
    return this.utcFromTimestamp(this.#now as EpochMilliseconds);
  }

  /** Returns the clock time without reading the strategy or running callbacks. */
  timestampNow(): EpochMilliseconds {
    return this.#now as EpochMilliseconds;
  }

  #read(): void {
    const strategy = this.#strategy;
    if (strategy === undefined) return;
    const step = strategy.nextRead(this.callbackDepth);
    if (step !== undefined) {
      this.moveClockWithOptions(step.time, step.as, DEFAULT_MONOTONIC[step.as]);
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
