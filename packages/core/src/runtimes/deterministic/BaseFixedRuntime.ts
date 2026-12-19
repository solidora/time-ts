import type { EpochMilliseconds, TimezoneDefinition } from "../../types/types.ts";
import type { AnyDateLibrary } from "../runtime-base.ts";
import { BaseSequentialRuntime, REPEAT_LAST } from "./BaseSequentialRuntime.ts";

/** Base class for deterministic fixed runtimes. */

export class BaseFixedRuntime<TDate> extends BaseSequentialRuntime<TDate> {
  /**
   * @param localTimezone The runtime timezone.
   * @param fixedTime The fixed clock time.
   * @param library The adapter's date library.
   */
  constructor(
    localTimezone: TimezoneDefinition,
    fixedTime: string | EpochMilliseconds | number | TDate,
    library: AnyDateLibrary<TDate>,
  ) {
    super(localTimezone, [{ time: fixedTime }], library, REPEAT_LAST);
    // Time never advances on a fixed clock, so scheduled callbacks are never due - see ITimers.
    // Microtasks aren't time-driven, so they still run - see mayRunDueCallbacks's own checkpoint.
    this.disableDueDraining();
  }
}
