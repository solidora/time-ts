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
   * @returns A new builder; this one is unchanged.
   */
  withTimezone(timezone: TimezoneDefinition): TBuilder;

  /**
   * Uses the host timezone.
   * @returns A new builder; this one is unchanged.
   */
  withHostTimezone(): TBuilder;

  /**
   * Restores the default timezone (`Etc/UTC`).
   * @returns A new builder; this one is unchanged.
   */
  withDefaultTimezone(): TBuilder;
}

/** Selects a deterministic runtime strategy. */
interface IAsModeBuilders<TDate, TArranged, TManual> {
  /**
   * Starts a time provider whose clock reads return the times you arrange.
   * @param arrange Declares the times with `withFixedTime()` or `withTimeSequence()` and returns the result.
   * @throws {TypeError} If `arrange` is not a function, or doesn't return the options it was given, with a time declared.
   * @example
   * ```ts
   * createTimeProvider(adapter).asArranged((arrange) => arrange.withFixedTime("2026-01-01")).create();
   * ```
   */
  asArranged(
    arrange: (arrange: IArrangedTimeOptions<TDate>) => IDeclaredArrangedTimeOptions<TDate>,
  ): TArranged;
  /**
   * Starts a manual time provider, whose clock you move yourself.
   * @param manual Optionally sets the initial time and the `moveUntil()` timers limit, and returns the result.
   * @throws {TypeError} If `manual` is given but not a function, or doesn't return the options it was given.
   * @example
   * ```ts
   * createTimeProvider(adapter).asManual((manual) => manual.withInitialTime("2026-01-01")).create();
   * ```
   */
  asManual(manual?: (manual: IManualTimeOptions<TDate>) => IManualTimeOptions<TDate>): TManual;
}

/** Sets a manual clock's inputs, inside `asManual()`; each has a default. */
export interface IManualTimeOptions<TDate> {
  /**
   * Sets the initial time; defaults to the Unix epoch.
   * @throws If the time is invalid.
   */
  withInitialTime(initialDateTime: string | number | TDate): IManualTimeOptions<TDate>;
  /**
   * Sets how many timers `moveUntil()` may fire; defaults to 1000.
   * @throws {RangeError} If `limit` is not a positive integer.
   */
  withMoveUntilTimersLimit(limit: number): IManualTimeOptions<TDate>;
}

declare const arrangeState: unique symbol;

/** Declares the times an arranged clock returns, inside `asArranged()`; the last declaration wins. */
export interface IArrangedTimeSetter<TDate> {
  /**
   * Every clock read returns `time`; scheduling a timer throws, as it would never fire.
   * @throws If `time` is invalid.
   */
  withFixedTime(time: string | number | TDate): IDeclaredArrangedTimeOptions<TDate>;
  /**
   * Each clock read returns the next time of `times`, reached by default with a backward snap or a forward flow.
   * @throws {RangeError} If `times` is empty while `whenExhausted` is `"cycle"` or `"repeatLast"`, or `pausedFromDepth` is neither a positive integer nor `Infinity`.
   * @throws {TypeError} If `whenExhausted` is unknown.
   * @throws If a time is invalid, or a step flows or sleeps backward.
   */
  withTimeSequence(
    times: readonly TimeSequenceItem<TDate>[],
    options?: ITimeSequenceOptions,
  ): IDeclaredArrangedTimeOptions<TDate>;
}

/** `asArranged()`'s options, before a time is declared. */
export interface IArrangedTimeOptions<TDate> extends IArrangedTimeSetter<TDate> {
  /** Type-only mark: never set at runtime. */
  readonly [arrangeState]?: "none";
}

/** `asArranged()`'s options once a time is declared, which its callback must return. */
export interface IDeclaredArrangedTimeOptions<TDate> extends IArrangedTimeSetter<TDate> {
  /** Type-only mark: never set at runtime. */
  readonly [arrangeState]?: "declared";
}

/** Builds an arranged deterministic time provider. */
export interface IArrangedTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
>
  extends
    ICreateTimeProvider<WithAddonTypeRules<IDeterministicTimeProvider<TDate> & TExtra, TRules>>,
    IComposeWithTimezone<IArrangedTimeProviderBuilder<TDate, TExtra, TRules>> {}

/** Builds an arranged deterministic UTC-only time provider. */
export interface IUtcOnlyArrangedTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
> extends ICreateTimeProvider<
  WithAddonTypeRules<IUtcOnlyDeterministicTimeProvider<TDate> & TExtra, TRules>
> {}

/** Builds a manual deterministic time provider. */
export interface IManualTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
>
  extends
    ICreateTimeProvider<WithAddonTypeRules<IManualTimeProvider<TDate> & TExtra, TRules>>,
    IComposeWithTimezone<IManualTimeProviderBuilder<TDate, TExtra, TRules>> {}

/** Builds a manual deterministic UTC-only time provider. */
export interface IUtcOnlyManualTimeProviderBuilder<
  TDate,
  TExtra = unknown,
  TRules extends IAddonTypeRule = INoAddonTypeRule,
> extends ICreateTimeProvider<
  WithAddonTypeRules<IUtcOnlyManualTimeProvider<TDate> & TExtra, TRules>
> {}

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
   * @returns A new builder; this one is unchanged.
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
   * @returns A new builder; this one is unchanged.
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
  TDate,
  IArrangedTimeProviderBuilder<TDate, TExtra, TRules>,
  IManualTimeProviderBuilder<TDate, TExtra, TRules>
> {
  /**
   * Adds an addon: call its factory, e.g. `use(addon())`.
   * @param addon The addon.
   * @returns A new builder; this one is unchanged.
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
  TDate,
  IUtcOnlyArrangedTimeProviderBuilder<TDate, TExtra, TRules>,
  IUtcOnlyManualTimeProviderBuilder<TDate, TExtra, TRules>
> {
  /**
   * Adds an addon: call its factory, e.g. `use(addon())`.
   * @param addon The addon.
   * @returns A new builder; this one is unchanged.
   * @throws If an addon of the same name was already added.
   */
  use<TSurface extends object, TRule extends IAddonTypeRule = INoAddonTypeRule>(
    addon: IDeterministicAddon<TDate, TSurface, TRule>,
  ): IUtcOnlyDeterministicTimeProviderBuilder<TDate, TExtra & TSurface, TRules | TRule>;
}
