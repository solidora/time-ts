import type {
  IDeterministicAdapter,
  IDisposable,
  IDeterministicTimeProvider,
  IManualTimeProvider,
  IRuntime,
  ITimeSequenceOptions,
  ISystemAdapter,
  ITimeProvider,
  IUtcOnlyDeterministicAdapter,
  IUtcOnlyDeterministicTimeProvider,
  IUtcOnlyManualTimeProvider,
  IUtcOnlySystemAdapter,
  IUtcOnlyTimeProvider,
  TimezoneDefinition,
  TimeSequenceItem,
  IDeterministicRuntime,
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

interface IWithRuntime<TDate, TRuntime extends IRuntime<TDate> | IDeterministicRuntime<TDate>> {
  get runtime(): TRuntime;
  applyToRuntime(runtime: TRuntime): void;
}

// _TDate is a phantom type parameter here: it isn't referenced in this interface's own body,
// but every consumer relies on it to constrain an addon to a specific TDate (e.g.
// `registerAddon(addon: IAddon<TDate>)`, `AddonBuilderFactory<TDate, TAddon extends IAddon<TDate>>`).
/** An addon attached by `.use()`. */
export interface IAddon<_TDate> extends IDisposable {}

/** An addon for a system time provider. */
export interface ISystemAddon<TDate> extends IAddon<TDate>, IWithRuntime<TDate, IRuntime<TDate>> {}

/** An addon for a deterministic time provider. */
export interface IDeterministicAddon<TDate>
  extends IAddon<TDate>, IWithRuntime<TDate, IDeterministicRuntime<TDate>> {}

/** Public addon members exposed by a composed time provider. */
type PublicAddonSurface<TDate, TAddon extends IAddon<TDate>> = Omit<
  TAddon,
  keyof IAddon<TDate> | keyof IWithRuntime<TDate, IRuntime<TDate> | IDeterministicRuntime<TDate>>
>;

/** Factory that produces a fresh addon. */
export interface IAddonBuilder<TAddon extends IAddon<any> = IAddon<any>> {
  /** Builds the addon. */
  create(): TAddon;
}

/** Factory for an addon and optional builder extras. */
export type AddonBuilderFactory<TDate, TAddon extends IAddon<TDate>, TBuilderExtra = unknown> = (
  typeHint?: TDate,
) => IAddonBuilder<TAddon> & TBuilderExtra;

/** Public builder extras exposed by `.use()`. */
export type PublicBuilderSurface<TBuilderExtra> = Omit<TBuilderExtra, keyof IAddonBuilder>;

/** Selects a deterministic runtime strategy. */
interface IAsRuntimeBuilders<TArranged, TManual> {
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
export interface IArrangedRuntimeBuilder<TDate, TExtra = unknown>
  extends
    ICreateTimeProvider<IDeterministicTimeProvider<TDate> & TExtra>,
    IComposeWithTimezone<IArrangedRuntimeBuilder<TDate, TExtra>>,
    IArrangeTimes<TDate, IArrangedRuntimeBuilder<TDate, TExtra>> {}

/** Builds an arranged deterministic UTC-only time provider. */
export interface IUtcOnlyArrangedRuntimeBuilder<TDate, TExtra = unknown>
  extends
    ICreateTimeProvider<IUtcOnlyDeterministicTimeProvider<TDate> & TExtra>,
    IArrangeTimes<TDate, IUtcOnlyArrangedRuntimeBuilder<TDate, TExtra>> {}

/** Builds a manual deterministic time provider. */
export interface IManualRuntimeBuilder<TDate, TExtra = unknown>
  extends
    ICreateTimeProvider<IManualTimeProvider<TDate> & TExtra>,
    IComposeWithTimezone<IManualRuntimeBuilder<TDate, TExtra>> {
  /** Sets the initial time. */
  withInitialTime(initialDateTime: string | number | TDate): IManualRuntimeBuilder<TDate, TExtra>;
  /**
   * Sets how many timers `moveUntil()` may fire; defaults to 1000.
   * @throws If `limit` is not a positive integer.
   */
  withMoveUntilTimersLimit(limit: number): IManualRuntimeBuilder<TDate, TExtra>;
}

/** Builds a manual deterministic UTC-only time provider. */
interface IUtcOnlyManualRuntimeBuilder<TDate, TExtra = unknown> extends ICreateTimeProvider<
  IUtcOnlyManualTimeProvider<TDate> & TExtra
> {
  /** Sets the initial time. */
  withInitialTime(
    initialDateTime: string | number | TDate,
  ): IUtcOnlyManualRuntimeBuilder<TDate, TExtra>;
  /**
   * Sets how many timers `moveUntil()` may fire; defaults to 1000.
   * @throws If `limit` is not a positive integer.
   */
  withMoveUntilTimersLimit(limit: number): IUtcOnlyManualRuntimeBuilder<TDate, TExtra>;
}

/** Builds a system time provider, optionally with addons. */
export interface ISystemPluggedRuntimeBuilder<TDate, TExtra = unknown>
  extends
    ICreateTimeProvider<ITimeProvider<TDate> & TExtra>,
    IComposeWithTimezone<ISystemPluggedRuntimeBuilder<TDate, TExtra>> {
  /**
   * Adds an addon.
   * @param addonBuilderFactory The addon builder.
   */
  use<TAddon extends ISystemAddon<TDate>, TBuilderExtra = unknown>(
    addonBuilderFactory: AddonBuilderFactory<TDate, TAddon, TBuilderExtra>,
  ): ISystemPluggedRuntimeBuilder<TDate, TExtra & PublicAddonSurface<TDate, TAddon>> &
    PublicBuilderSurface<TBuilderExtra>;
}

/** Builds a system UTC-only time provider, optionally with addons. */
export interface IUtcOnlySystemPluggedRuntimeBuilder<
  TDate,
  TExtra = unknown,
> extends ICreateTimeProvider<IUtcOnlyTimeProvider<TDate> & TExtra> {
  /**
   * Adds an addon.
   * @param addonBuilderFactory The addon builder.
   */
  use<TAddon extends ISystemAddon<TDate>, TBuilderExtra = unknown>(
    addonBuilderFactory: AddonBuilderFactory<TDate, TAddon, TBuilderExtra>,
  ): IUtcOnlySystemPluggedRuntimeBuilder<TDate, TExtra & PublicAddonSurface<TDate, TAddon>> &
    PublicBuilderSurface<TBuilderExtra>;
}

/** Entry point for building a deterministic time provider. */
export interface IDeterministicPluggedRuntimeBuilder<TDate, TExtra = unknown>
  extends
    IComposeWithTimezone<IDeterministicPluggedRuntimeBuilder<TDate, TExtra>>,
    IAsRuntimeBuilders<
      IArrangedRuntimeBuilder<TDate, TExtra>,
      IManualRuntimeBuilder<TDate, TExtra>
    > {
  /**
   * Adds an addon.
   * @param addonBuilderFactory The addon builder.
   */
  use<TAddon extends IDeterministicAddon<TDate>, TBuilderExtra = unknown>(
    addonBuilderFactory: AddonBuilderFactory<TDate, TAddon, TBuilderExtra>,
  ): IDeterministicPluggedRuntimeBuilder<TDate, TExtra & PublicAddonSurface<TDate, TAddon>> &
    PublicBuilderSurface<TBuilderExtra>;
}

/** Entry point for building a deterministic UTC-only time provider. */
export interface IUtcOnlyDeterministicPluggedRuntimeBuilder<
  TDate,
  TExtra = unknown,
> extends IAsRuntimeBuilders<
  IUtcOnlyArrangedRuntimeBuilder<TDate, TExtra>,
  IUtcOnlyManualRuntimeBuilder<TDate, TExtra>
> {
  /**
   * Adds an addon.
   * @param addonBuilderFactory The addon builder.
   */
  use<TAddon extends IDeterministicAddon<TDate>, TBuilderExtra = unknown>(
    addonBuilderFactory: AddonBuilderFactory<TDate, TAddon, TBuilderExtra>,
  ): IUtcOnlyDeterministicPluggedRuntimeBuilder<TDate, TExtra & PublicAddonSurface<TDate, TAddon>> &
    PublicBuilderSurface<TBuilderExtra>;
}

/** Factory for system runtime builders. */
export interface IRuntimeBuilder {
  /**
   * Creates a time provider builder.
   * @param adapter The adapter.
   */
  for<TDate>(adapter: IUtcOnlySystemAdapter<TDate>): IUtcOnlySystemPluggedRuntimeBuilder<TDate>;

  /**
   * Creates a time provider builder.
   * @param adapter The adapter.
   */
  for<TDate>(adapter: ISystemAdapter<TDate>): ISystemPluggedRuntimeBuilder<TDate>;
}

/** Factory for deterministic runtime builders. */
export interface IDeterministicRuntimeBuilder {
  /**
   * Creates a deterministic time provider builder.
   * @param adapter The adapter.
   */
  for<TDate>(
    adapter: IUtcOnlyDeterministicAdapter<TDate>,
  ): IUtcOnlyDeterministicPluggedRuntimeBuilder<TDate>;

  /**
   * Creates a deterministic time provider builder.
   * @param adapter The adapter.
   */
  for<TDate>(adapter: IDeterministicAdapter<TDate>): IDeterministicPluggedRuntimeBuilder<TDate>;
}
