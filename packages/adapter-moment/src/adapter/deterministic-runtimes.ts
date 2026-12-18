import {
  BaseFixedRuntime,
  BaseManualRuntime,
  BaseSequentialRuntime,
  BaseUtcOnlyDeterministicAdapter,
} from "@solidora/time/deterministic";
import type { ITimeSequenceOptions } from "@solidora/time/deterministic";
import type { EpochMilliseconds, IMoveOptions, TimezoneDefinition } from "@solidora/time";
import { RuntimeHelper } from "./runtime-helper.ts";
import type moment from "moment";

class FixedRuntime extends BaseFixedRuntime<moment.Moment> {
  constructor(
    localTimezone: TimezoneDefinition,
    fixedTime: string | EpochMilliseconds | number | moment.Moment,
  ) {
    super(localTimezone, fixedTime, RuntimeHelper);
  }
}

class SequentialRuntime extends BaseSequentialRuntime<moment.Moment> {
  constructor(
    localTimezone: TimezoneDefinition,
    sequentialMoves: {
      time: string | EpochMilliseconds | number | moment.Moment;
      as?: IMoveOptions["as"];
    }[],
    options?: ITimeSequenceOptions,
  ) {
    super(localTimezone, sequentialMoves, RuntimeHelper, options);
  }
}

class ManualRuntime extends BaseManualRuntime<moment.Moment> {
  constructor(
    localTimezone: TimezoneDefinition,
    fixedTime: string | EpochMilliseconds | number | moment.Moment,
    moveUntilTimersLimit: number,
  ) {
    super(localTimezone, fixedTime, moveUntilTimersLimit, RuntimeHelper);
  }
  protected advanceYears(time: moment.Moment, years: number): moment.Moment {
    return time.add({ years });
  }
  protected advanceMonths(time: moment.Moment, months: number): moment.Moment {
    return time.add({ months });
  }
}

export class DeterministicAdapter extends BaseUtcOnlyDeterministicAdapter<moment.Moment> {
  protected readonly ManualRuntimeCtor: typeof ManualRuntime = ManualRuntime;
  protected readonly FixedRuntimeCtor: typeof FixedRuntime = FixedRuntime;
  protected readonly SequentialRuntimeCtor: typeof SequentialRuntime = SequentialRuntime;
}
