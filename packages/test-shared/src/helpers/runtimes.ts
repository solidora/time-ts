import {
  createTimeProvider,
  type IAdapter,
  type IRuntime,
  type ISystemPluggedRuntimeBuilder,
  type IUtcOnlyAdapter,
  type TimezoneDefinition,
} from "@solidora/time";
import {
  createTimeProvider as createDeterministicTimeProvider,
  DEFAULT_MOVE_UNTIL_TIMERS_LIMIT,
  type IDeterministicPluggedRuntimeBuilder,
  type IDeterministicRuntime,
  type IManualRuntime,
  type ITimeSequenceOptions,
  type TimeSequenceItem,
} from "@solidora/time/deterministic";

/** An adapter of either kind. */
export type AnyAdapter<TDate> = IAdapter<TDate> | IUtcOnlyAdapter<TDate>;

/**
 * Builds a provider through the public builders and hands back the runtime behind it, which the
 * shared runtime suites test directly. An addon is the only public way to reach that runtime.
 */
function captureRuntime<TRuntime>(
  build: (
    use: <TBuilder extends { use: (factory: never) => TBuilder }>(builder: TBuilder) => TBuilder,
  ) => unknown,
): TRuntime {
  let captured: TRuntime | undefined;
  const capture = () => ({
    create: () => ({
      applyToRuntime: (runtime: TRuntime) => {
        captured = runtime;
      },
      dispose: () => {},
      isDisposed: false,
    }),
  });
  build((builder) => builder.use(capture as never));
  return captured!;
}

/** Widens `createTimeProvider.for()`, whose overloads collapse to the UTC-only one. */
function systemBuilder<TDate>(adapter: AnyAdapter<TDate>): ISystemPluggedRuntimeBuilder<TDate> {
  return createTimeProvider.for(adapter as IAdapter<TDate>) as ISystemPluggedRuntimeBuilder<TDate>;
}

function deterministicBuilder<TDate>(
  adapter: AnyAdapter<TDate>,
): IDeterministicPluggedRuntimeBuilder<TDate> {
  return createDeterministicTimeProvider.for(
    adapter as IAdapter<TDate>,
  ) as IDeterministicPluggedRuntimeBuilder<TDate>;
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
      captureRuntime((use) => zoned(use(systemBuilder(adapter)), timezone).create()),
    createFixedRuntime: (
      timezone: TimezoneDefinition | undefined,
      fixedTime: string | number | TDate,
    ): IDeterministicRuntime<TDate> =>
      captureRuntime((use) =>
        zoned(use(deterministicBuilder(adapter)).asArranged(), timezone)
          .withFixedTime(fixedTime)
          .create(),
      ),
    createManualRuntime: (
      timezone: TimezoneDefinition | undefined,
      initialTime: string | number | TDate,
      moveUntilTimersLimit: number = DEFAULT_MOVE_UNTIL_TIMERS_LIMIT,
    ): IManualRuntime<TDate> =>
      captureRuntime((use) =>
        zoned(use(deterministicBuilder(adapter)).asManual(), timezone)
          .withInitialTime(initialTime)
          .withMoveUntilTimersLimit(moveUntilTimersLimit)
          .create(),
      ),
    createSequentialRuntime: (
      timezone: TimezoneDefinition | undefined,
      times: readonly TimeSequenceItem<TDate>[],
      options?: ITimeSequenceOptions,
    ): IDeterministicRuntime<TDate> =>
      captureRuntime((use) =>
        zoned(use(deterministicBuilder(adapter)).asArranged(), timezone)
          .withTimeSequence(times, options)
          .create(),
      ),
  };
}
