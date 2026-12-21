import type {
  EpochMilliseconds,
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
  IArrangedTimeSetter,
  IDeclaredArrangedTimeOptions,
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
import type { AnyDateLibrary } from "../runtimes/runtime-base.ts";
import { AddonList, assertAdapter, BaseModeBuilder } from "./builder-base.ts";
import type { BaseDeterministicRuntime } from "../runtimes/deterministic/BaseDeterministicRuntime.ts";
import { declareTimeSequence, SequenceClock } from "../runtimes/deterministic/clock-strategies.ts";
import { DeterministicRuntime } from "../runtimes/deterministic/DeterministicRuntime.ts";
import { FixedRuntime } from "../runtimes/deterministic/FixedRuntime.ts";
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
  readonly #library: AnyDateLibrary<TDate>;
  initialTime = 0 as EpochMilliseconds;
  moveUntilTimersLimit = DEFAULT_MOVE_UNTIL_TIMERS_LIMIT;

  constructor(library: AnyDateLibrary<TDate>) {
    this.#library = library;
  }

  withInitialTime(initialDateTime: string | number | TDate): IManualTimeOptions<TDate> {
    this.initialTime = this.#library.toTimestamp(initialDateTime);
    return this;
  }

  withMoveUntilTimersLimit(limit: number): IManualTimeOptions<TDate> {
    if (!Number.isInteger(limit) || limit < 1) {
      throw new RangeError(`Invalid moveUntil timers limit: ${String(limit)}`);
    }
    this.moveUntilTimersLimit = limit;
    return this;
  }
}

/** Runs `asManual()`'s optional callback; plain JavaScript callers get the checks the types make. */
function setManualOptions<TDate>(
  library: AnyDateLibrary<TDate>,
  manual: ((manual: IManualTimeOptions<TDate>) => IManualTimeOptions<TDate>) | undefined,
): ManualTimeOptions<TDate> {
  const options = new ManualTimeOptions(library);
  if (manual === undefined) return options;
  const example = "(manual) => manual.withInitialTime(0)";
  if (typeof manual !== "function") {
    throw new TypeError(`asManual() takes nothing, or a callback, e.g. ${example}`);
  }
  if (manual(options) !== options) {
    throw new TypeError(
      `asManual() needs its callback to return the options it was given, e.g. ${example}`,
    );
  }
  return options;
}

class ManualTimeProviderBuilder<TDate>
  extends BaseModeBuilder<AnyDeterministicAdapter<TDate>>
  implements IManualTimeProviderBuilder<TDate>
{
  readonly #initialTime: EpochMilliseconds;
  readonly #moveUntilTimersLimit: number;
  readonly #addons: readonly AnyDeterministicAddon<TDate>[];

  constructor(
    adapter: AnyDeterministicAdapter<TDate>,
    addons: readonly AnyDeterministicAddon<TDate>[],
    { initialTime, moveUntilTimersLimit }: ManualTimeOptions<TDate>,
  ) {
    super(adapter);
    this.#initialTime = initialTime;
    this.#addons = addons;
    this.#moveUntilTimersLimit = moveUntilTimersLimit;
  }

  create(): IManualTimeProvider<TDate> {
    const adapter = this.adapter;
    const runtime = new ManualRuntime(
      timezoneOf(adapter, this.localTimezone),
      this.#initialTime,
      this.#moveUntilTimersLimit,
      adapter.library,
    );
    applyAddons(this.#addons, runtime);
    return Object.freeze(runtime);
  }
}

/** Creates the runtime of an arranged provider, on `timezone`. */
type ArrangedRuntimeFactory<TDate> = (timezone: TimezoneDefinition) => DeterministicRuntime<TDate>;

/** What `asArranged()`'s callback declares: a fixed time or a sequence, the last call winning. */
class ArrangedTimeOptions<TDate> implements IArrangedTimeSetter<TDate> {
  readonly #library: AnyDateLibrary<TDate>;
  createRuntime?: ArrangedRuntimeFactory<TDate>;

  constructor(library: AnyDateLibrary<TDate>) {
    this.#library = library;
  }

  withFixedTime(time: string | number | TDate): IDeclaredArrangedTimeOptions<TDate> {
    const library = this.#library;
    const timestamp = library.toTimestamp(time);
    this.createRuntime = (timezone) => new FixedRuntime(timezone, library, timestamp);
    return this;
  }

  withTimeSequence(
    times: readonly TimeSequenceItem<TDate>[],
    options?: ITimeSequenceOptions,
  ): IDeclaredArrangedTimeOptions<TDate> {
    const library = this.#library;
    const sequence = declareTimeSequence(times, library, options);
    this.createRuntime = (timezone) =>
      new DeterministicRuntime(timezone, library, new SequenceClock(sequence));
    return this;
  }
}

/** Runs `asArranged()`'s callback; plain JavaScript callers get the checks the types make. */
function arrangeTimes<TDate>(
  library: AnyDateLibrary<TDate>,
  arrange: (arrange: IArrangedTimeOptions<TDate>) => IDeclaredArrangedTimeOptions<TDate>,
): ArrangedRuntimeFactory<TDate> {
  const example = "(arrange) => arrange.withFixedTime(0)";
  if (typeof arrange !== "function") {
    throw new TypeError(`asArranged() takes a callback, e.g. ${example}`);
  }
  const options = new ArrangedTimeOptions(library);
  if (arrange(options) !== options || options.createRuntime === undefined) {
    throw new TypeError(
      `asArranged() needs its callback to declare a time and return the result, e.g. ${example}`,
    );
  }
  return options.createRuntime;
}

class ArrangedTimeProviderBuilder<TDate>
  extends BaseModeBuilder<AnyDeterministicAdapter<TDate>>
  implements IArrangedTimeProviderBuilder<TDate>
{
  readonly #createRuntime: ArrangedRuntimeFactory<TDate>;
  readonly #addons: readonly AnyDeterministicAddon<TDate>[];

  constructor(
    adapter: AnyDeterministicAdapter<TDate>,
    addons: readonly AnyDeterministicAddon<TDate>[],
    createRuntime: ArrangedRuntimeFactory<TDate>,
  ) {
    super(adapter);
    this.#addons = addons;
    this.#createRuntime = createRuntime;
  }

  create(): IDeterministicTimeProvider<TDate> {
    const runtime = this.#createRuntime(timezoneOf(this.adapter, this.localTimezone));
    applyAddons(this.#addons, runtime);
    return Object.freeze(runtime);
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
    const options = setManualOptions(this.#adapter.library, manual);
    return Object.freeze(
      new ManualTimeProviderBuilder(this.#adapter, [...this.#addons.addons], options),
    );
  }

  asArranged(
    arrange: (arrange: IArrangedTimeOptions<TDate>) => IDeclaredArrangedTimeOptions<TDate>,
  ): IArrangedTimeProviderBuilder<TDate> {
    const createRuntime = arrangeTimes(this.#adapter.library, arrange);
    return Object.freeze(
      new ArrangedTimeProviderBuilder(this.#adapter, [...this.#addons.addons], createRuntime),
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
