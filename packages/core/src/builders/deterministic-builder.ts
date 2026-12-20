import { declareSequence, type SequenceExhaustionBehavior } from "@solidora/core";
import type {
  IAdapter,
  IDeterministicTimeProvider,
  IManualTimeProvider,
  ITimeSequenceOptions,
  IUtcOnlyAdapter,
  TimeSequenceItem,
  TimezoneDefinition,
} from "../types/types.ts";
import { DEFAULT_MOVE_UNTIL_TIMERS_LIMIT } from "../types/types.ts";
import type {
  IArrangedTimeProviderBuilder,
  IDeterministicTimeProviderBuilder,
  IManualTimeProviderBuilder,
  IUtcOnlyDeterministicTimeProviderBuilder,
} from "./builders.ts";
import {
  attachAddons,
  DeterministicAddonHost,
  type IAddonTypeRule,
  type IDeterministicAddon,
} from "../addons/addon.ts";
import { AddonList, assertAdapter, BaseModeBuilder } from "./builder-base.ts";
import type { BaseDeterministicRuntime } from "../runtimes/deterministic/BaseDeterministicRuntime.ts";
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

type AnyDeterministicAddon<TDate> = IDeterministicAddon<TDate, object>;

function applyAddons<TDate>(
  addons: readonly AnyDeterministicAddon<TDate>[],
  runtime: BaseDeterministicRuntime<TDate>,
): void {
  if (addons.length > 0) attachAddons(runtime, new DeterministicAddonHost(runtime), addons);
}

class ManualTimeProviderBuilder<TDate>
  extends BaseModeBuilder<AnyDeterministicAdapter<TDate>>
  implements IManualTimeProviderBuilder<TDate>
{
  #initialDateTime?: string | number | TDate;
  #moveUntilTimersLimit: number;
  #addons: readonly AnyDeterministicAddon<TDate>[];

  constructor(
    adapter: AnyDeterministicAdapter<TDate>,
    addons: readonly AnyDeterministicAddon<TDate>[],
  ) {
    super(adapter);
    this.#initialDateTime = undefined;
    this.#addons = addons;
    this.#moveUntilTimersLimit = DEFAULT_MOVE_UNTIL_TIMERS_LIMIT;
  }

  withInitialTime(initialDateTime: string | number | TDate): IManualTimeProviderBuilder<TDate> {
    this.#initialDateTime = initialDateTime;
    return this;
  }

  withMoveUntilTimersLimit(limit: number): IManualTimeProviderBuilder<TDate> {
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
    applyAddons(this.#addons, runtime);
    return Object.freeze(runtime);
  }
}

function validatePausedFromDepth(depth: number = Infinity): void {
  if (depth !== Infinity && !(Number.isInteger(depth) && depth >= 1)) {
    throw new RangeError(`Invalid pausedFromDepth: ${depth}`);
  }
}

class ArrangedTimeProviderBuilder<TDate>
  extends BaseModeBuilder<AnyDeterministicAdapter<TDate>>
  implements IArrangedTimeProviderBuilder<TDate>
{
  #fixedTime: string | number | TDate = 0;
  #sequence?: {
    times: readonly TimeSequenceItem<TDate>[];
    options: ITimeSequenceOptions & { whenExhausted: SequenceExhaustionBehavior };
  };
  #addons: readonly AnyDeterministicAddon<TDate>[];

  constructor(
    adapter: AnyDeterministicAdapter<TDate>,
    addons: readonly AnyDeterministicAddon<TDate>[],
  ) {
    super(adapter);
    this.#addons = addons;
  }

  withFixedTime(time: string | number | TDate): IArrangedTimeProviderBuilder<TDate> {
    this.#fixedTime = time;
    this.#sequence = undefined;
    return this;
  }

  withTimeSequence(
    times: readonly TimeSequenceItem<TDate>[],
    options?: ITimeSequenceOptions,
  ): IArrangedTimeProviderBuilder<TDate> {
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
    applyAddons(this.#addons, runtime);
    return Object.freeze(runtime);
  }

  #createFixedRuntime(time: string | number | TDate): DeterministicRuntime<TDate> {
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
  ): DeterministicRuntime<TDate> {
    const adapter = this.adapter;
    const { library } = adapter;
    return new DeterministicRuntime(
      timezoneOf(adapter, this.localTimezone),
      library,
      new SequenceClock(times, library, options),
    );
  }
}

class DeterministicTimeProviderBuilder<TDate> implements IDeterministicTimeProviderBuilder<TDate> {
  readonly #adapter: AnyDeterministicAdapter<TDate>;
  readonly #addons = new AddonList<AnyDeterministicAddon<TDate>>();

  constructor(adapter: AnyDeterministicAdapter<TDate>) {
    this.#adapter = assertAdapter(adapter);
  }

  use<TSurface extends object, TRule extends IAddonTypeRule>(
    addon: IDeterministicAddon<TDate, TSurface, TRule>,
  ): IDeterministicTimeProviderBuilder<TDate, TSurface, TRule> {
    this.#addons.add(addon);
    return this as unknown as IDeterministicTimeProviderBuilder<TDate, TSurface, TRule>;
  }

  asManual(): IManualTimeProviderBuilder<TDate> {
    return Object.freeze(new ManualTimeProviderBuilder(this.#adapter, [...this.#addons.addons]));
  }

  asArranged(): IArrangedTimeProviderBuilder<TDate> {
    return Object.freeze(new ArrangedTimeProviderBuilder(this.#adapter, [...this.#addons.addons]));
  }
}

/**
 * Starts building a deterministic time provider on `adapter`.
 * @param adapter The adapter.
 * @returns The builder.
 * @example
 * ```ts
 * const timeProvider = createTimeProvider(adapter).asArranged().withFixedTime("2024-01-01").create();
 * ```
 */
export function createDeterministicTimeProvider<TDate>(
  adapter: IUtcOnlyAdapter<TDate>,
): IUtcOnlyDeterministicTimeProviderBuilder<TDate>;
/**
 * Starts building a deterministic time provider on `adapter`.
 * @param adapter The adapter.
 * @returns The builder.
 */
export function createDeterministicTimeProvider<TDate>(
  adapter: IAdapter<TDate>,
): IDeterministicTimeProviderBuilder<TDate>;
export function createDeterministicTimeProvider<TDate>(
  adapter: AnyDeterministicAdapter<TDate>,
): IDeterministicTimeProviderBuilder<TDate> | IUtcOnlyDeterministicTimeProviderBuilder<TDate> {
  // The runtime always has every capability: only the declared type narrows for UTC-only adapters.
  return new DeterministicTimeProviderBuilder(adapter);
}
