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
  IArrangedTimeOptions,
  IArrangedTimeProviderBuilder,
  IDeterministicTimeProviderBuilder,
  IManualTimeOptions,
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

/** What `asManual()`'s callback sets: the initial time and the `moveUntil()` timers limit. */
class ManualTimeOptions<TDate> implements IManualTimeOptions<TDate> {
  initialTime: string | number | TDate = 0;
  moveUntilTimersLimit = DEFAULT_MOVE_UNTIL_TIMERS_LIMIT;

  withInitialTime(initialDateTime: string | number | TDate): IManualTimeOptions<TDate> {
    this.initialTime = initialDateTime;
    return this;
  }

  withMoveUntilTimersLimit(limit: number): IManualTimeOptions<TDate> {
    if (!Number.isInteger(limit) || limit < 1) {
      throw new Error(`Invalid moveUntil timers limit: ${limit}`);
    }
    this.moveUntilTimersLimit = limit;
    return this;
  }
}

/** Runs `asManual()`'s optional callback; plain JavaScript callers get the check the types make. */
function setManualOptions<TDate>(
  manual: ((manual: IManualTimeOptions<TDate>) => IManualTimeOptions<TDate>) | undefined,
): ManualTimeOptions<TDate> {
  const options = new ManualTimeOptions<TDate>();
  if (manual !== undefined && manual(options) !== options) {
    throw new TypeError("asManual() needs its callback to return the options it was given");
  }
  return options;
}

class ManualTimeProviderBuilder<TDate>
  extends BaseModeBuilder<AnyDeterministicAdapter<TDate>>
  implements IManualTimeProviderBuilder<TDate>
{
  readonly #initialDateTime: string | number | TDate;
  readonly #moveUntilTimersLimit: number;
  readonly #addons: readonly AnyDeterministicAddon<TDate>[];

  constructor(
    adapter: AnyDeterministicAdapter<TDate>,
    addons: readonly AnyDeterministicAddon<TDate>[],
    { initialTime, moveUntilTimersLimit }: ManualTimeOptions<TDate>,
  ) {
    super(adapter);
    this.#initialDateTime = initialTime;
    this.#addons = addons;
    this.#moveUntilTimersLimit = moveUntilTimersLimit;
  }

  create(): IManualTimeProvider<TDate> {
    const initialTime = this.#initialDateTime;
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

type ArrangedSequence<TDate> = {
  readonly times: readonly TimeSequenceItem<TDate>[];
  readonly options: ITimeSequenceOptions & { whenExhausted: SequenceExhaustionBehavior };
};

/** What `asArranged()`'s callback declares: a fixed time or a sequence, the last call winning. */
class ArrangedTimeOptions<TDate> implements IArrangedTimeOptions<TDate, boolean> {
  declared = false;
  fixedTime: string | number | TDate = 0;
  sequence?: ArrangedSequence<TDate>;

  withFixedTime(time: string | number | TDate): IArrangedTimeOptions<TDate, true> {
    this.declared = true;
    this.fixedTime = time;
    this.sequence = undefined;
    return this as IArrangedTimeOptions<TDate, true>;
  }

  withTimeSequence(
    times: readonly TimeSequenceItem<TDate>[],
    options?: ITimeSequenceOptions,
  ): IArrangedTimeOptions<TDate, true> {
    const { values, whenExhausted } = declareSequence("time", times, options);
    validatePausedFromDepth(options?.pausedFromDepth);
    this.declared = true;
    // The runtime reads the items as they are: no per-creation copy into steps here.
    this.sequence = {
      times: values,
      options: { whenExhausted, pausedFromDepth: options?.pausedFromDepth },
    };
    return this as IArrangedTimeOptions<TDate, true>;
  }
}

/** Runs `asArranged()`'s callback; plain JavaScript callers get the check the types make. */
function arrangeTimes<TDate>(
  arrange: (arrange: IArrangedTimeOptions<TDate>) => IArrangedTimeOptions<TDate, true>,
): ArrangedTimeOptions<TDate> {
  const options = new ArrangedTimeOptions<TDate>();
  if (arrange(options) !== options || !options.declared) {
    throw new TypeError(
      "asArranged() needs its callback to declare a time with withFixedTime() or withTimeSequence() and return it",
    );
  }
  return options;
}

class ArrangedTimeProviderBuilder<TDate>
  extends BaseModeBuilder<AnyDeterministicAdapter<TDate>>
  implements IArrangedTimeProviderBuilder<TDate>
{
  readonly #fixedTime: string | number | TDate;
  readonly #sequence?: ArrangedSequence<TDate>;
  readonly #addons: readonly AnyDeterministicAddon<TDate>[];

  constructor(
    adapter: AnyDeterministicAdapter<TDate>,
    addons: readonly AnyDeterministicAddon<TDate>[],
    { fixedTime, sequence }: ArrangedTimeOptions<TDate>,
  ) {
    super(adapter);
    this.#addons = addons;
    this.#fixedTime = fixedTime;
    this.#sequence = sequence;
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

  asManual(
    manual?: (manual: IManualTimeOptions<TDate>) => IManualTimeOptions<TDate>,
  ): IManualTimeProviderBuilder<TDate> {
    const options = setManualOptions(manual);
    return Object.freeze(
      new ManualTimeProviderBuilder(this.#adapter, [...this.#addons.addons], options),
    );
  }

  asArranged(
    arrange: (arrange: IArrangedTimeOptions<TDate>) => IArrangedTimeOptions<TDate, true>,
  ): IArrangedTimeProviderBuilder<TDate> {
    const times = arrangeTimes(arrange);
    return Object.freeze(
      new ArrangedTimeProviderBuilder(this.#adapter, [...this.#addons.addons], times),
    );
  }
}

/**
 * Starts building a deterministic time provider on `adapter`.
 * @param adapter The adapter.
 * @returns The builder.
 * @example
 * ```ts
 * const timeProvider = createTimeProvider(adapter)
 *   .asArranged((arrange) => arrange.withFixedTime("2024-01-01"))
 *   .create();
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
