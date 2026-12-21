import {
  createTimeProvider,
  type IAdapter,
  type ICalendarScheme,
  type IClock,
  type IConverter,
  type IMicrotasks,
  type IScheduledHandle,
  type ITimeProviderBuilder,
  type ITimeProvider,
  type ITimers,
  type IUtcOnlyAdapter,
  type IUtcOnlyConverter,
  type IUtcOnlyTimeProvider,
  type TimezoneDefinition,
} from "@solidora/time";
import {
  createTimeProvider as createDeterministicTimeProvider,
  DEFAULT_MOVE_UNTIL_TIMERS_LIMIT,
  type IAddonQueue,
  type IDeterministicMicrotasks,
  type IDeterministicTimeProviderBuilder,
  type IDeterministicTimeProvider,
  type IDeterministicTimers,
  type IManualTimeProvider,
  type ITimeSequenceOptions,
  type TimeSequenceItem,
} from "@solidora/time/deterministic";

/** An adapter of either kind. */
export type AnyAdapter<TDate> = IAdapter<TDate> | IUtcOnlyAdapter<TDate>;

/** Members core's runtimes have beside the provider's: the shared suites test them too. */
interface IDeterministicRuntimeMembers {
  createAddonQueue(): IAddonQueue;
}

interface IRuntimeMembers<TDate> {
  assertIsNotDisposed(): void;
  clearTimer(handle: IScheduledHandle): void;
  readonly calendarScheme: ICalendarScheme<TDate>;
}

/*
 * A provider is its runtime: the object also has its facades' members flattened. These mirror
 * core's runtime interfaces, which it no longer exports.
 */
/** The runtime behind a system provider. */
export type IRuntime<TDate> = ITimeProvider<TDate> &
  IClock<TDate> &
  IConverter<TDate> &
  ITimers &
  IMicrotasks &
  IRuntimeMembers<TDate>;

/** The runtime behind a UTC-only system provider. */
export type IUtcOnlyRuntime<TDate> = IUtcOnlyTimeProvider<TDate> &
  IUtcOnlyTimeProvider<TDate>["clock"] &
  IUtcOnlyConverter<TDate> &
  ITimers &
  IMicrotasks &
  IRuntimeMembers<TDate>;

/** The runtime behind a deterministic provider. */
type IDeterministicRuntime<TDate> = IDeterministicTimeProvider<TDate> &
  IClock<TDate> &
  IConverter<TDate> &
  IDeterministicTimers &
  Omit<IDeterministicMicrotasks, "pendingCount"> &
  IRuntimeMembers<TDate> &
  IDeterministicRuntimeMembers;

/** The runtime behind a manual provider. */
export type IManualRuntime<TDate> = IManualTimeProvider<TDate> &
  IManualTimeProvider<TDate>["clock"] &
  IConverter<TDate> &
  IDeterministicTimers &
  Omit<IDeterministicMicrotasks, "pendingCount"> &
  IRuntimeMembers<TDate> &
  IDeterministicRuntimeMembers & {
    /** Timers `moveUntil()` may fire before it throws. */
    moveUntilTimersLimit: number;
  };

/** Widens `createTimeProvider()`, whose overloads collapse to the UTC-only one. */
function systemBuilder<TDate>(adapter: AnyAdapter<TDate>): ITimeProviderBuilder<TDate> {
  return createTimeProvider(adapter as IAdapter<TDate>) as ITimeProviderBuilder<TDate>;
}

function deterministicBuilder<TDate>(
  adapter: AnyAdapter<TDate>,
): IDeterministicTimeProviderBuilder<TDate> {
  return createDeterministicTimeProvider(
    adapter as IAdapter<TDate>,
  ) as IDeterministicTimeProviderBuilder<TDate>;
}

/**
 * Creates the runtimes the shared suites test, from one adapter. A UTC-only adapter ignores the
 * timezone, as its builders have no `withTimezone()`.
 */
export function runtimesFor<TDate>(adapter: AnyAdapter<TDate>) {
  const zoned = <T extends { withTimezone(timezone: TimezoneDefinition): T }>(
    builder: T,
    timezone: TimezoneDefinition | undefined,
  ): T =>
    adapter.supportsLocalTime && timezone !== undefined ? builder.withTimezone(timezone) : builder;

  return {
    createSystemRuntime: (timezone?: TimezoneDefinition): IRuntime<TDate> =>
      zoned(systemBuilder(adapter).asNative(), timezone).create() as unknown as IRuntime<TDate>,
    createFixedRuntime: (
      timezone: TimezoneDefinition | undefined,
      fixedTime: string | number | TDate,
    ): IDeterministicRuntime<TDate> =>
      zoned(
        deterministicBuilder(adapter).asArranged((arrange) => arrange.withFixedTime(fixedTime)),
        timezone,
      ).create() as unknown as IDeterministicRuntime<TDate>,
    createManualRuntime: (
      timezone: TimezoneDefinition | undefined,
      initialTime: string | number | TDate,
      moveUntilTimersLimit: number = DEFAULT_MOVE_UNTIL_TIMERS_LIMIT,
    ): IManualRuntime<TDate> =>
      zoned(
        deterministicBuilder(adapter).asManual((manual) =>
          manual.withInitialTime(initialTime).withMoveUntilTimersLimit(moveUntilTimersLimit),
        ),
        timezone,
      ).create() as unknown as IManualRuntime<TDate>,
    createSequentialRuntime: (
      timezone: TimezoneDefinition | undefined,
      times: readonly TimeSequenceItem<TDate>[],
      options?: ITimeSequenceOptions,
    ): IDeterministicRuntime<TDate> =>
      zoned(
        deterministicBuilder(adapter).asArranged((arrange) =>
          arrange.withTimeSequence(times, options),
        ),
        timezone,
      ).create() as unknown as IDeterministicRuntime<TDate>,
  };
}
