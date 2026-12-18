import type {
  EpochMilliseconds,
  IDeterministicAdapter,
  IDeterministicRuntime,
  IManualRuntime,
  IMoveOptions,
  IUtcOnlyDeterministicAdapter,
  IUtcOnlyDeterministicRuntime,
  IUtcOnlyManualRuntime,
  ITimeSequenceOptions,
  TimezoneDefinition,
} from "../types/types.ts";

/** Base deterministic adapter. */
export abstract class BaseDeterministicAdapter<TDate> implements IDeterministicAdapter<TDate> {
  readonly supportsLocalTime = true as const;

  /** Constructor for the manual runtime. */
  protected abstract readonly ManualRuntimeCtor: new (
    localTimezone: TimezoneDefinition,
    initialTime: string | EpochMilliseconds | number | TDate,
    moveUntilTimersLimit: number,
  ) => IManualRuntime<TDate>;

  /** Constructor for the fixed runtime. */
  protected abstract readonly FixedRuntimeCtor: new (
    localTimezone: TimezoneDefinition,
    initialTime: string | EpochMilliseconds | number | TDate,
  ) => IDeterministicRuntime<TDate>;

  /** Constructor for the sequential runtime. */
  protected abstract readonly SequentialRuntimeCtor: new (
    localTimezone: TimezoneDefinition,
    sequentialMoves: {
      time: string | EpochMilliseconds | number | TDate;
      as?: IMoveOptions["as"];
    }[],
    options?: ITimeSequenceOptions,
  ) => IDeterministicRuntime<TDate>;

  createManualRuntime(
    localTimezone: TimezoneDefinition,
    initialTime: string | EpochMilliseconds | number | TDate,
    moveUntilTimersLimit: number,
  ): IManualRuntime<TDate> {
    return new this.ManualRuntimeCtor(localTimezone, initialTime, moveUntilTimersLimit);
  }

  createFixedRuntime(
    localTimezone: TimezoneDefinition,
    initialTime: string | EpochMilliseconds | number | TDate,
  ): IDeterministicRuntime<TDate> {
    return new this.FixedRuntimeCtor(localTimezone, initialTime);
  }

  createSequentialRuntime(
    localTimezone: TimezoneDefinition,
    sequentialMoves: {
      time: string | EpochMilliseconds | number | TDate;
      as?: IMoveOptions["as"];
    }[],
    options?: ITimeSequenceOptions,
  ): IDeterministicRuntime<TDate> {
    return new this.SequentialRuntimeCtor(localTimezone, sequentialMoves, options);
  }
}

/** Base deterministic adapter for UTC-only date libraries. */
export abstract class BaseUtcOnlyDeterministicAdapter<
  TDate,
> implements IUtcOnlyDeterministicAdapter<TDate> {
  readonly supportsLocalTime = false as const;

  /** Constructor for the manual runtime. */
  protected abstract readonly ManualRuntimeCtor: new (
    localTimezone: TimezoneDefinition,
    initialTime: string | EpochMilliseconds | number | TDate,
    moveUntilTimersLimit: number,
  ) => IUtcOnlyManualRuntime<TDate>;

  /** Constructor for the fixed runtime. */
  protected abstract readonly FixedRuntimeCtor: new (
    localTimezone: TimezoneDefinition,
    initialTime: string | EpochMilliseconds | number | TDate,
  ) => IUtcOnlyDeterministicRuntime<TDate>;

  /** Constructor for the sequential runtime. */
  protected abstract readonly SequentialRuntimeCtor: new (
    localTimezone: TimezoneDefinition,
    sequentialMoves: {
      time: string | EpochMilliseconds | number | TDate;
      as?: IMoveOptions["as"];
    }[],
    options?: ITimeSequenceOptions,
  ) => IUtcOnlyDeterministicRuntime<TDate>;

  #utcTimezone: TimezoneDefinition = "Etc/UTC";

  createManualRuntime(
    initialTime: string | EpochMilliseconds | number | TDate,
    moveUntilTimersLimit: number,
  ): IUtcOnlyManualRuntime<TDate> {
    return new this.ManualRuntimeCtor(this.#utcTimezone, initialTime, moveUntilTimersLimit);
  }

  createFixedRuntime(
    initialTime: string | EpochMilliseconds | number | TDate,
  ): IUtcOnlyDeterministicRuntime<TDate> {
    return new this.FixedRuntimeCtor(this.#utcTimezone, initialTime);
  }

  createSequentialRuntime(
    sequentialMoves: {
      time: string | EpochMilliseconds | number | TDate;
      as?: IMoveOptions["as"];
    }[],
    options?: ITimeSequenceOptions,
  ): IUtcOnlyDeterministicRuntime<TDate> {
    return new this.SequentialRuntimeCtor(this.#utcTimezone, sequentialMoves, options);
  }
}
