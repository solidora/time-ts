import type { EpochMilliseconds, IScheduledHandle, TimezoneDefinition } from "../../types/types.ts";
import type { AnyDateLibrary } from "../runtime-base.ts";
import { StayingClock } from "./clock-strategies.ts";
import { DeterministicRuntime } from "./DeterministicRuntime.ts";

/**
 * A deterministic runtime whose clock never moves: a timer would never fire, so scheduling one
 * throws rather than leaving a test waiting forever. Microtasks aren't
 * time-driven, so they still run.
 */
export class FixedRuntime<TDate> extends DeterministicRuntime<TDate> {
  constructor(
    localTimezone: TimezoneDefinition,
    library: AnyDateLibrary<TDate>,
    time: EpochMilliseconds,
  ) {
    super(localTimezone, library, new StayingClock(time));
    // An addon may still queue entries, to run on demand: never let them be due.
    this.disableDueDraining();
  }

  override once(): IScheduledHandle {
    return this.#rejectTimer();
  }

  override every(): IScheduledHandle {
    return this.#rejectTimer();
  }

  override recurring(): IScheduledHandle {
    return this.#rejectTimer();
  }

  override wait(): Promise<void> {
    return this.#rejectTimer();
  }

  #rejectTimer(): never {
    this.assertIsNotDisposed();
    throw new Error(
      "A fixed clock never fires timers. Use asManual() and move the clock, or withTimeSequence()",
    );
  }
}
