import type { EpochMilliseconds, IAddonHost, IScheduledHandle } from "@solidora/time";
import {
  computeNextOccurrence,
  parseCronExpression,
  parseCronSpec,
  type DayOfWeekName,
  type ICronSpec,
  type MonthName,
} from "./cron-parser.ts";
import type { ICronApi } from "./types.ts";

/** Implements {@link ICronApi} on the host's timers and calendar scheme. */
export class CronApi<
  TDate,
  TMonthName extends string = MonthName,
  TWeekdayName extends string = DayOfWeekName,
> implements ICronApi<TDate, TMonthName, TWeekdayName> {
  readonly #host: IAddonHost<TDate>;

  constructor(host: IAddonHost<TDate>) {
    this.#host = host;
    // Bound, so it can be passed around on its own.
    this.schedule = this.schedule.bind(this) as this["schedule"];
  }

  schedule(expression: string, callback: () => void): IScheduledHandle;
  schedule(spec: ICronSpec<TMonthName, TWeekdayName>, callback: () => void): IScheduledHandle;
  schedule(
    expressionOrSpec: string | ICronSpec<TMonthName, TWeekdayName>,
    callback: () => void,
  ): IScheduledHandle {
    const { calendarScheme, clock } = this.#host;
    const timezone = "timezone" in clock ? clock.timezone : "Etc/UTC";
    const parsed =
      typeof expressionOrSpec === "string"
        ? parseCronExpression(expressionOrSpec, calendarScheme)
        : parseCronSpec(expressionOrSpec as ICronSpec<MonthName, DayOfWeekName>, calendarScheme);
    const nextAfter = (time: EpochMilliseconds): EpochMilliseconds =>
      calendarScheme.toTimestamp(
        computeNextOccurrence(parsed, calendarScheme.fromTimestamp(time), timezone, calendarScheme),
      );
    const scheduledAt = clock.timestampNow();
    let due = nextAfter(scheduledAt);
    // A wake before `due` means the wall clock went back: wait again. After it, run once, even if
    // the wall clock skipped several occurrences.
    /*
      `callback` is invoked without a try/catch on purpose: a throwing cron callback is just a
      throwing scheduler callback, and the runtime already has one policy for those - rethrow in a
      Node-like environment, log and carry on in a browser-like one (see ITimers). Catching here
      would put cron on a third path of its own, invisible to that policy. It does mean a run that
      throws stops the schedule, exactly as `recurring` documents; catch inside your own callback
      if a failing run should not end the job.
    */
    return this.#host.timers.recurring(
      () => {
        const now = clock.timestampNow();
        if (now >= due) {
          callback();
          due = nextAfter(Math.max(due, now) as EpochMilliseconds);
        }
        return { milliseconds: due - now };
      },
      { milliseconds: due - scheduledAt },
    );
  }
}
