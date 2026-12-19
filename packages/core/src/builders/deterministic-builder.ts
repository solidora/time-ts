import { declareSequence, type SequenceExhaustionBehavior } from "@solidora/core";
import type {
  IAdapter,
  IDeterministicRuntime,
  IDeterministicTimeProvider,
  IManualTimeProvider,
  ITimeSequenceOptions,
  IUtcOnlyAdapter,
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
import { SequenceClock, StayingClock } from "../runtimes/deterministic/clock-strategies.ts";
import { DeterministicRuntime } from "../runtimes/deterministic/DeterministicRuntime.ts";
import { ManualRuntime } from "../runtimes/deterministic/ManualRuntime.ts";

type AnyDeterministicAdapter<TDate> = IAdapter<TDate> | IUtcOnlyAdapter<TDate>;

/** UTC-only adapters have no timezone: their runtimes run on UTC. */
function timezoneOf<TDate>(
  adapter: AnyDeterministicAdapter<TDate>,
  localTimezone: TimezoneDefinition,
): TimezoneDefinition {
  return adapter.supportsLocalTime ? localTimezone : "Etc/UTC";
}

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
    const adapter = this.adapter;
    const runtime = new ManualRuntime(
      timezoneOf(adapter, this.localTimezone),
      initialTime,
      moveUntilTimersLimit,
      adapter.library,
    );
    applyAddonBuilders(this.#addonBuilders, runtime);
    return Object.freeze(runtime);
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
    times: readonly TimeSequenceItem<TDate>[];
    options: ITimeSequenceOptions & { whenExhausted: SequenceExhaustionBehavior };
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
    const { values, whenExhausted } = declareSequence("time", times, options);
    validatePausedFromDepth(options?.pausedFromDepth);
    // The runtime reads the items as they are: no per-creation copy into steps here.
    this.#sequence = {
      times: values,
      options: { whenExhausted, pausedFromDepth: options?.pausedFromDepth },
    };
    return this;
  }

  create(): IDeterministicTimeProvider<TDate> {
    const sequence = this.#sequence;
    const runtime = sequence
      ? this.#createSequentialRuntime(sequence.times, sequence.options)
      : this.#createFixedRuntime(this.#fixedTime);
    applyAddonBuilders(this.#addonBuilders, runtime);
    return Object.freeze(runtime);
  }

  #createFixedRuntime(time: string | number | TDate): IDeterministicRuntime<TDate> {
    const adapter = this.adapter;
    const { library } = adapter;
    return new DeterministicRuntime(
      timezoneOf(adapter, this.localTimezone),
      library,
      new StayingClock(library.toTimestamp(time), false),
    );
  }

  #createSequentialRuntime(
    times: readonly TimeSequenceItem<TDate>[],
    options: ITimeSequenceOptions & { whenExhausted: SequenceExhaustionBehavior },
  ): IDeterministicRuntime<TDate> {
    const adapter = this.adapter;
    const { library } = adapter;
    return new DeterministicRuntime(
      timezoneOf(adapter, this.localTimezone),
      library,
      new SequenceClock(times, library, options),
    );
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
    Only the declared type at this boundary is restricted for IUtcOnlyAdapter adapters, so this widening is safe.
  */
  for<TDate>(adapter: IUtcOnlyAdapter<TDate>): IUtcOnlyDeterministicPluggedRuntimeBuilder<TDate>;

  for<TDate>(adapter: IAdapter<TDate>): IDeterministicPluggedRuntimeBuilder<TDate>;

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
