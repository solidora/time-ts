import {
  BaseDeterministicAdapter,
  BaseFixedRuntime,
  BaseManualRuntime,
  BaseSequentialRuntime,
} from "@solidora/time/deterministic";
import type { ITimeSequenceOptions } from "@solidora/time/deterministic";
import type { EpochMilliseconds, IMoveOptions, TimezoneDefinition } from "@solidora/time";
import { RuntimeHelper } from "./runtime-helper.ts";
import dayjs from "dayjs";

class FixedRuntime extends BaseFixedRuntime<dayjs.Dayjs> {
  constructor(
    localTimezone: TimezoneDefinition,
    fixedTime: string | EpochMilliseconds | number | dayjs.Dayjs,
  ) {
    super(localTimezone, fixedTime, RuntimeHelper);
  }
}

class SequentialRuntime extends BaseSequentialRuntime<dayjs.Dayjs> {
  constructor(
    localTimezone: TimezoneDefinition,
    sequentialMoves: {
      time: string | EpochMilliseconds | number | dayjs.Dayjs;
      as?: IMoveOptions["as"];
    }[],
    options?: ITimeSequenceOptions,
  ) {
    super(localTimezone, sequentialMoves, RuntimeHelper, options);
  }
}

class ManualRuntime extends BaseManualRuntime<dayjs.Dayjs> {
  constructor(
    localTimezone: TimezoneDefinition,
    fixedTime: string | EpochMilliseconds | number | dayjs.Dayjs,
    moveUntilTimersLimit: number,
  ) {
    super(localTimezone, fixedTime, moveUntilTimersLimit, RuntimeHelper);
  }
  protected advanceYears(time: dayjs.Dayjs, years: number): dayjs.Dayjs {
    return time.add(years, "year");
  }
  protected advanceMonths(time: dayjs.Dayjs, months: number): dayjs.Dayjs {
    return time.add(months, "month");
  }
}

export class DeterministicAdapter extends BaseDeterministicAdapter<dayjs.Dayjs> {
  protected readonly ManualRuntimeCtor: typeof ManualRuntime = ManualRuntime;
  protected readonly FixedRuntimeCtor: typeof FixedRuntime = FixedRuntime;
  protected readonly SequentialRuntimeCtor: typeof SequentialRuntime = SequentialRuntime;
}
