import type {
  IDeterministicAdapter,
  IDeterministicRuntime,
  IDeterministicTimeProvider,
  IManualRuntime,
  IManualTimeProvider,
  ITimeSequenceOptions,
  ITimeSequenceStep,
  IUtcOnlyDeterministicAdapter,
  MoveKind,
  SequenceEnd,
  TimeSequenceItem,
  TimezoneDefinition,
} from "../types/types.ts";
import { DEFAULT_MOVE_UNTIL_TIMERS_LIMIT } from "../types/types.ts";
import type {
  AddonBuilderFactory,
  PublicBuilderSurface,
  IAddonBuilder,
  IArrangedRuntimeBuilder,
  IDeterministicPluggedRuntimeBuilder,
  IDeterministicRuntimeBuilder,
  IManualRuntimeBuilder,
  IDeterministicAddon,
  IUtcOnlyDeterministicPluggedRuntimeBuilder,
} from "./builders.ts";
import { BaseRuntimeBuilder } from "./builder-base.ts";

type AnyDeterministicAdapter<TDate> =
  | IDeterministicAdapter<TDate>
  | IUtcOnlyDeterministicAdapter<TDate>;

function applyAddonBuilders<TDate>(
  addonBuilders: readonly IAddonBuilder<IDeterministicAddon<TDate>>[],
  runtime: IDeterministicRuntime<TDate>,
): void {
  for (const addonBuilder of addonBuilders) {
    addonBuilder.create().applyToRuntime(runtime);
  }
}

class ManualRuntimeBuilder<TDate>
  extends BaseRuntimeBuilder<AnyDeterministicAdapter<TDate>>
  implements IManualRuntimeBuilder<TDate>
{
  #initialDateTime?: string | number | TDate;
  #moveUntilTimersLimit: number;
  #addonBuilders: readonly IAddonBuilder<IDeterministicAddon<TDate>>[];

  constructor(
    adapter: AnyDeterministicAdapter<TDate>,
    localTimezone: TimezoneDefinition,
    addonBuilders: readonly IAddonBuilder<IDeterministicAddon<TDate>>[],
  ) {
    super(adapter, localTimezone);
    this.#initialDateTime = undefined;
    this.#addonBuilders = addonBuilders;
    this.#moveUntilTimersLimit = DEFAULT_MOVE_UNTIL_TIMERS_LIMIT;
  }

  withInitialTime(initialDateTime: string | number | TDate): IManualRuntimeBuilder<TDate> {
    this.#initialDateTime = initialDateTime;
    return this;
  }

  withMoveUntilTimersLimit(limit: number): IManualRuntimeBuilder<TDate> {
    if (!Number.isInteger(limit) || limit < 1) {
      throw new Error(`Invalid moveUntil timers limit: ${limit}`);
    }
    this.#moveUntilTimersLimit = limit;
    return this;
  }

  create(): IManualTimeProvider<TDate> {
    const initialTime = this.#initialDateTime ?? 0;
    const moveUntilTimersLimit = this.#moveUntilTimersLimit;
    const runtime = this.adapter.supportsLocalTime
      ? this.adapter.createManualRuntime(this.localTimezone, initialTime, moveUntilTimersLimit)
      : (this.adapter.createManualRuntime(
          initialTime,
          moveUntilTimersLimit,
        ) as unknown as IManualRuntime<TDate>);
    applyAddonBuilders(this.#addonBuilders, runtime);
    return Object.freeze(runtime);
  }
}

const SEQUENCE_ENDS: readonly SequenceEnd[] = ["throw", "cycle", "repeatLast"];

function isSequenceStep<TDate>(item: TimeSequenceItem<TDate>): item is ITimeSequenceStep<TDate> {
  // A plain object is a step; a date-library value (a class instance) is a time.
  return (
    typeof item === "object" && item !== null && Object.getPrototypeOf(item) === Object.prototype
  );
}

function validateWhenExhausted(length: number, whenExhausted: SequenceEnd = "throw"): void {
  if (!SEQUENCE_ENDS.includes(whenExhausted)) {
    throw new TypeError(
      `The time sequence option whenExhausted must be "throw", "cycle" or "repeatLast", not ${String(whenExhausted)}`,
    );
  }
  if (length === 0 && whenExhausted !== "throw") {
    throw new RangeError(`An empty time sequence can't use whenExhausted "${whenExhausted}"`);
  }
}

function validatePausedFromDepth(depth: number = Infinity): void {
  if (depth !== Infinity && !(Number.isInteger(depth) && depth >= 1)) {
    throw new RangeError(`Invalid pausedFromDepth: ${depth}`);
  }
}

class ArrangedRuntimeBuilder<TDate>
  extends BaseRuntimeBuilder<AnyDeterministicAdapter<TDate>>
  implements IArrangedRuntimeBuilder<TDate>
{
  #fixedTime: string | number | TDate = 0;
  #sequence?: {
    moves: { time: string | number | TDate; as?: MoveKind }[];
    options: ITimeSequenceOptions;
  };
  #addonBuilders: readonly IAddonBuilder<IDeterministicAddon<TDate>>[];

  constructor(
    adapter: AnyDeterministicAdapter<TDate>,
    localTimezone: TimezoneDefinition,
    addonBuilders: readonly IAddonBuilder<IDeterministicAddon<TDate>>[],
  ) {
    super(adapter, localTimezone);
    this.#addonBuilders = addonBuilders;
  }

  withFixedTime(time: string | number | TDate): IArrangedRuntimeBuilder<TDate> {
    this.#fixedTime = time;
    this.#sequence = undefined;
    return this;
  }

  withTimeSequence(
    times: readonly TimeSequenceItem<TDate>[],
    options?: ITimeSequenceOptions,
  ): IArrangedRuntimeBuilder<TDate> {
    validateWhenExhausted(times.length, options?.whenExhausted);
    validatePausedFromDepth(options?.pausedFromDepth);
    this.#sequence = {
      moves: times.map((item) =>
        isSequenceStep(item) ? { time: item.time, as: item.as } : { time: item },
      ),
      options: { whenExhausted: options?.whenExhausted, pausedFromDepth: options?.pausedFromDepth },
    };
    return this;
  }

  create(): IDeterministicTimeProvider<TDate> {
    const sequence = this.#sequence;
    const runtime = sequence
      ? this.#createSequentialRuntime(sequence.moves, sequence.options)
      : this.#createFixedRuntime(this.#fixedTime);
    applyAddonBuilders(this.#addonBuilders, runtime);
    return Object.freeze(runtime);
  }

  #createFixedRuntime(time: string | number | TDate): IDeterministicRuntime<TDate> {
    return this.adapter.supportsLocalTime
      ? this.adapter.createFixedRuntime(this.localTimezone, time)
      : (this.adapter.createFixedRuntime(time) as unknown as IDeterministicRuntime<TDate>);
  }

  #createSequentialRuntime(
    moves: { time: string | number | TDate; as?: MoveKind }[],
    options: ITimeSequenceOptions,
  ): IDeterministicRuntime<TDate> {
    return this.adapter.supportsLocalTime
      ? this.adapter.createSequentialRuntime(this.localTimezone, moves, options)
      : (this.adapter.createSequentialRuntime(
          moves,
          options,
        ) as unknown as IDeterministicRuntime<TDate>);
  }
}

class DeterministicPluggedRuntimeBuilder<TDate>
  extends BaseRuntimeBuilder<AnyDeterministicAdapter<TDate>>
  implements IDeterministicPluggedRuntimeBuilder<TDate>
{
  #addonBuilders: IAddonBuilder<IDeterministicAddon<TDate>>[] = [];

  constructor(adapter: AnyDeterministicAdapter<TDate>, localTimezone: TimezoneDefinition) {
    super(adapter, localTimezone);
  }

  use<TAddon extends IDeterministicAddon<TDate>, TBuilderExtra = unknown>(
    addonBuilderFactory: AddonBuilderFactory<TDate, TAddon, TBuilderExtra>,
  ): IDeterministicPluggedRuntimeBuilder<TDate, TAddon> & PublicBuilderSurface<TBuilderExtra> {
    const addonBuilder: IAddonBuilder<IDeterministicAddon<TDate>> = addonBuilderFactory();
    BaseRuntimeBuilder.assertNoAddonCollision(this, addonBuilder);
    this.#addonBuilders.push(addonBuilder);
    BaseRuntimeBuilder.spliceAddonExtras(this, addonBuilder);
    return this as unknown as IDeterministicPluggedRuntimeBuilder<TDate, TAddon> &
      PublicBuilderSurface<TBuilderExtra>;
  }

  asManual(): IManualRuntimeBuilder<TDate> {
    return Object.freeze(
      new ManualRuntimeBuilder(this.adapter, this.localTimezone, this.#addonBuilders),
    );
  }

  asArranged(): IArrangedRuntimeBuilder<TDate> {
    return Object.freeze(
      new ArrangedRuntimeBuilder(this.adapter, this.localTimezone, this.#addonBuilders),
    );
  }
}

class DeterministicRuntimeBuilder implements IDeterministicRuntimeBuilder {
  /*
    The underlying runtime objects always have the full capability regardless of which overload matched.
    Only the declared type at this boundary is restricted for IUtcOnlyDeterministicAdapter adapters, so this widening is safe.
  */
  for<TDate>(
    adapter: IUtcOnlyDeterministicAdapter<TDate>,
  ): IUtcOnlyDeterministicPluggedRuntimeBuilder<TDate>;

  for<TDate>(adapter: IDeterministicAdapter<TDate>): IDeterministicPluggedRuntimeBuilder<TDate>;

  for<TDate>(
    adapter: AnyDeterministicAdapter<TDate>,
  ):
    | IDeterministicPluggedRuntimeBuilder<TDate>
    | IUtcOnlyDeterministicPluggedRuntimeBuilder<TDate> {
    return new DeterministicPluggedRuntimeBuilder(adapter, "Etc/UTC");
  }
}

/**
 * Entry point for building deterministic time providers.
 *
 * @example
 * ```ts
 * const timeProvider = createTimeProvider.for(dayjsAdapter).asArranged().withFixedTime("2024-01-01").create();
 * ```
 */
export const createDeterministicTimeProvider: IDeterministicRuntimeBuilder =
  new DeterministicRuntimeBuilder();
