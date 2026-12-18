import {
  BaseDeterministicAdapter,
  BaseFixedRuntime,
  BaseManualRuntime,
  BaseSequentialRuntime,
} from "@solidora/time/deterministic";
import type { ITimeSequenceOptions } from "@solidora/time/deterministic";
import type { EpochMilliseconds, IMoveOptions, TimezoneDefinition } from "@solidora/time";
import { RuntimeHelper } from "./runtime-helper.ts";
import { DateTime } from "luxon";

class FixedRuntime extends BaseFixedRuntime<DateTime> {
  constructor(
    localTimezone: TimezoneDefinition,
    fixedTime: string | EpochMilliseconds | number | DateTime,
  ) {
    super(localTimezone, fixedTime, RuntimeHelper);
  }
}

class SequentialRuntime extends BaseSequentialRuntime<DateTime> {
  constructor(
    localTimezone: TimezoneDefinition,
    sequentialMoves: {
      time: string | EpochMilliseconds | number | DateTime;
      as?: IMoveOptions["as"];
    }[],
    options?: ITimeSequenceOptions,
  ) {
    super(localTimezone, sequentialMoves, RuntimeHelper, options);
  }
}

class ManualRuntime extends BaseManualRuntime<DateTime> {
  constructor(
    localTimezone: TimezoneDefinition,
    fixedTime: string | EpochMilliseconds | number | DateTime,
    moveUntilTimersLimit: number,
  ) {
    super(localTimezone, fixedTime, moveUntilTimersLimit, RuntimeHelper);
  }
  protected advanceYears(time: DateTime<boolean>, years: number): DateTime<boolean> {
    return time.plus({ years });
  }
  protected advanceMonths(time: DateTime<boolean>, months: number): DateTime<boolean> {
    return time.plus({ months });
  }
}

export class DeterministicAdapter extends BaseDeterministicAdapter<DateTime> {
  protected readonly ManualRuntimeCtor: typeof ManualRuntime = ManualRuntime;
  protected readonly FixedRuntimeCtor: typeof FixedRuntime = FixedRuntime;
  protected readonly SequentialRuntimeCtor: typeof SequentialRuntime = SequentialRuntime;
}
