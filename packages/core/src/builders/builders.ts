import type {
  IAddon,
  IAddonTypeRule,
  IDeterministicAddon,
  INoAddonTypeRule,
  WithAddonTypeRules,
} from "../addons/addon.ts";
import type {
  IDeterministicTimeProvider,
  IManualTimeProvider,
  ITimeSequenceOptions,
  ITimeProvider,
  IUtcOnlyDeterministicTimeProvider,
  IUtcOnlyManualTimeProvider,
  IUtcOnlyTimeProvider,
  TimezoneDefinition,
  TimeSequenceItem,
} from "../types/types.ts";

interface ICreateTimeProvider<TProvider> {
  /** Builds the time provider. */
  create(): TProvider;
}

interface IComposeWithTimezone<TBuilder> {
  /**
   * Sets the local timezone.
   * @param timezone The local timezone.
   * @returns This builder.
   */
  withTimezone(timezone: TimezoneDefinition): TBuilder;

  /**
   * Uses the host timezone.
   * @returns This builder.
   */
  withHostTimezone(): TBuilder;

  /**
   * Restores the default timezone (`Etc/UTC`).
   * @returns This builder.
   */
  withDefaultTimezone(): TBuilder;
}

/** Selects a deterministic runtime strategy. */
interface IAsModeBuilders<TArranged, TManual> {
  /** Starts a time provider whose clock reads return the times you arrange. */
  asArranged(): TArranged;
  /** Starts a manual time provider, whose clock you move yourself. */
  asManual(): TManual;
}

/** Declares the times an arranged clock returns; the last declaration wins. */
interface IArrangeTimes<TDate, TSelf> {
  /** Every clock read returns `time`; timers never fire. */
  withFixedTime(time: string | number | TDate): TSelf;
  /**
   * Each clock read returns the next time of `times`, reached by default with a backward snap or a forward flow.
   * @throws {RangeError} If `times` is empty while `whenExhausted` is `"cycle"` or `"repeatLast"`, or `pausedFromDepth` is neither a positive integer nor `Infinity`.
   * @throws {TypeError} If `whenExhausted` is unknown.
   */
  withTimeSequence(
    times: readonly TimeSequenceItem<TDate>[],
    options?: ITimeSequenceOptions,
  ): TSelf;
}

/** Builds an arranged deterministic time provider. */
export interface IArrangedTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
>
  extends
    ICreateTimeProvider<WithAddonTypeRules<IDeterministicTimeProvider<TDate> & TExtra, TRules>>,
    IComposeWithTimezone<IArrangedTimeProviderBuilder<TDate, TExtra, TRules>>,
    IArrangeTimes<TDate, IArrangedTimeProviderBuilder<TDate, TExtra, TRules>> {}

/** Builds an arranged deterministic UTC-only time provider. */
export interface IUtcOnlyArrangedTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
>
  extends
    ICreateTimeProvider<
      WithAddonTypeRules<IUtcOnlyDeterministicTimeProvider<TDate> & TExtra, TRules>
    >,
    IArrangeTimes<TDate, IUtcOnlyArrangedTimeProviderBuilder<TDate, TExtra, TRules>> {}

/** Builds a manual deterministic time provider. */
export interface IManualTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
>
  extends
    ICreateTimeProvider<WithAddonTypeRules<IManualTimeProvider<TDate> & TExtra, TRules>>,
    IComposeWithTimezone<IManualTimeProviderBuilder<TDate, TExtra, TRules>> {
  /** Sets the initial time. */
  withInitialTime(
    initialDateTime: string | number | TDate,
  ): IManualTimeProviderBuilder<TDate, TExtra, TRules>;
  /**
   * Sets how many timers `moveUntil()` may fire; defaults to 1000.
   * @throws If `limit` is not a positive integer.
   */
  withMoveUntilTimersLimit(limit: number): IManualTimeProviderBuilder<TDate, TExtra, TRules>;
}

/** Builds a manual deterministic UTC-only time provider. */
export interface IUtcOnlyManualTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
> extends ICreateTimeProvider<
  WithAddonTypeRules<IUtcOnlyManualTimeProvider<TDate> & TExtra, TRules>
> {
  /** Sets the initial time. */
  withInitialTime(
    initialDateTime: string | number | TDate,
  ): IUtcOnlyManualTimeProviderBuilder<TDate, TExtra, TRules>;
  /**
   * Sets how many timers `moveUntil()` may fire; defaults to 1000.
   * @throws If `limit` is not a positive integer.
   */
  withMoveUntilTimersLimit(limit: number): IUtcOnlyManualTimeProviderBuilder<TDate, TExtra, TRules>;
}

/** Builds a native time provider: real clock, timers and microtasks. */
export interface INativeTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
>
  extends
    ICreateTimeProvider<WithAddonTypeRules<ITimeProvider<TDate> & TExtra, TRules>>,
    IComposeWithTimezone<INativeTimeProviderBuilder<TDate, TExtra, TRules>> {}

/** Builds a native UTC-only time provider. */
export interface IUtcOnlyNativeTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
> extends ICreateTimeProvider<WithAddonTypeRules<IUtcOnlyTimeProvider<TDate> & TExtra, TRules>> {}

/** Entry point for building a system time provider: add addons, then pick the mode. */
export interface ITimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
> {
  /**
   * Adds an addon: call its factory, e.g. `use(addon())`.
   * @param addon The addon.
   * @throws If an addon of the same name was already added.
   */
  use<TSurface extends object, TRule extends IAddonTypeRule = INoAddonTypeRule>(
    addon: IAddon<TDate, TSurface, TRule>,
  ): ITimeProviderBuilder<TDate, TExtra & TSurface, TRules | TRule>;
  /** Starts a native time provider, backed by the host's clock, timers and microtasks. */
  asNative(): INativeTimeProviderBuilder<TDate, TExtra, TRules>;
}

/** Entry point for building a system UTC-only time provider: add addons, then pick the mode. */
export interface IUtcOnlyTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
> {
  /**
   * Adds an addon: call its factory, e.g. `use(addon())`.
   * @param addon The addon.
   * @throws If an addon of the same name was already added.
   */
  use<TSurface extends object, TRule extends IAddonTypeRule = INoAddonTypeRule>(
    addon: IAddon<TDate, TSurface, TRule>,
  ): IUtcOnlyTimeProviderBuilder<TDate, TExtra & TSurface, TRules | TRule>;
  /** Starts a native time provider, backed by the host's clock, timers and microtasks. */
  asNative(): IUtcOnlyNativeTimeProviderBuilder<TDate, TExtra, TRules>;
}

/** Entry point for building a deterministic time provider: add addons, then pick the mode. */
export interface IDeterministicTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
> extends IAsModeBuilders<
  IArrangedTimeProviderBuilder<TDate, TExtra, TRules>,
  IManualTimeProviderBuilder<TDate, TExtra, TRules>
> {
  /**
   * Adds an addon: call its factory, e.g. `use(addon())`.
   * @param addon The addon.
   * @throws If an addon of the same name was already added.
   */
  use<TSurface extends object, TRule extends IAddonTypeRule = INoAddonTypeRule>(
    addon: IDeterministicAddon<TDate, TSurface, TRule>,
  ): IDeterministicTimeProviderBuilder<TDate, TExtra & TSurface, TRules | TRule>;
}

/** Entry point for building a deterministic UTC-only time provider: add addons, then pick the mode. */
export interface IUtcOnlyDeterministicTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
> extends IAsModeBuilders<
  IUtcOnlyArrangedTimeProviderBuilder<TDate, TExtra, TRules>,
  IUtcOnlyManualTimeProviderBuilder<TDate, TExtra, TRules>
> {
  /**
   * Adds an addon: call its factory, e.g. `use(addon())`.
   * @param addon The addon.
   * @throws If an addon of the same name was already added.
   */
  use<TSurface extends object, TRule extends IAddonTypeRule = INoAddonTypeRule>(
    addon: IDeterministicAddon<TDate, TSurface, TRule>,
  ): IUtcOnlyDeterministicTimeProviderBuilder<TDate, TExtra & TSurface, TRules | TRule>;
}
