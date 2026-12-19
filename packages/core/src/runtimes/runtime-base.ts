import { DefaultCalendarScheme } from "../calendar/default-calendar-scheme.ts";
import type {
  IScheduledHandle,
  ICalendarScheme,
  IClock,
  IMicrotasks,
  IConverter,
  ITimings,
  IRuntime,
  IScheduler,
  ITimers,
  IDateLibrary,
  IUtcDateLibrary,
  TimezoneDefinition,
  ITimerOptions,
  EpochMilliseconds,
  MonotonicMilliseconds,
} from "../types/types.ts";
import { type IDurationSpec } from "../helpers/branded-types.ts";
import type { IAddon } from "../deterministic.ts";

export class SystemHelper {
  static getRealHostTimezone(): string {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
}

/** Validates time and timezone inputs for adapter authors. */
export class TimeInputValidator {
  private static isMissingTime(time: unknown): boolean {
    return time === undefined || time === null;
  }

  private static isInvalidNumber(time: unknown): boolean {
    return typeof time === "number" && Number.isNaN(time);
  }

  private static isBlankString(time: unknown): boolean {
    return typeof time === "string" && time.trim() === "";
  }

  /**
   * Validates `time`.
   * @throws If `time` is `undefined`, `null`, `NaN`, or blank.
   */
  /* @__INLINE__ */
  static assertValid<TDate>(
    time: string | number | TDate,
  ): asserts time is string | number | TDate {
    if (
      TimeInputValidator.isMissingTime(time) ||
      TimeInputValidator.isInvalidNumber(time) ||
      TimeInputValidator.isBlankString(time)
    ) {
      this.throwInvalidTimeValue(time);
    }
  }

  /** Throws for invalid `time`. */
  /* @__INLINE__ */
  static throwInvalidTimeValue<TDate>(time: string | number | TDate): never {
    throw new Error(`Invalid time value (value was '${String(time)}')`);
  }

  /** Throws for invalid `timezone`. */
  /* @__INLINE__ */
  static throwInvalidTimezone(timezone: TimezoneDefinition): never {
    throw new Error(`Invalid timezone value (value was '${String(timezone)}')`);
  }
}

/** What a runtime needs of an adapter's date library; local time throws when UTC-only. */
export type AnyDateLibrary<TDate> = IUtcDateLibrary<TDate> & Partial<IDateLibrary<TDate>>;

function notSupported(): never {
  throw new Error("Operation not supported");
}

/** Base runtime coordinating a clock and timers. */
export abstract class BaseRuntime<TDate> implements IRuntime<TDate> {
  static readonly ABORTED_SIGNAL: AbortSignal = AbortSignal.abort();
  #localTimezone: TimezoneDefinition;
  #library: AnyDateLibrary<TDate>;
  #calendarScheme: ICalendarScheme<TDate>;
  #isDisposed: boolean;
  #abortController?: AbortController;
  #timersHandles: Set<IScheduledHandle>;
  #appliedAddons: Set<IAddon<TDate>>;
  protected constructor(localTimezone: TimezoneDefinition, library: AnyDateLibrary<TDate>) {
    this.#isDisposed = false;
    this.#abortController = undefined;
    this.#timersHandles = new Set<IScheduledHandle>();
    this.#appliedAddons = new Set<IAddon<TDate>>();
    this.#localTimezone = localTimezone;
    this.#library = library;
    this.#calendarScheme = library.calendarScheme ?? new DefaultCalendarScheme<TDate>(library);
  }

  registerAddon(addon: IAddon<TDate>): void {
    this.#appliedAddons.add(addon);
  }

  protected trackHandle(handle: IScheduledHandle, options?: ITimerOptions): IScheduledHandle {
    this.#timersHandles.add(handle);
    BaseRuntime.ensureTimerDisposalOnAbort(handle, options);
    return handle;
  }

  protected untrackHandle(handle: IScheduledHandle): void {
    this.#timersHandles.delete(handle);
  }

  get isDisposed(): boolean {
    return this.#isDisposed;
  }

  assertIsNotDisposed(): void {
    if (this.#isDisposed) {
      throw new Error("Invalid operation on a disposed runtime");
    }
  }

  get signal(): AbortSignal {
    if (this.#isDisposed === true) {
      return BaseRuntime.ABORTED_SIGNAL;
    }
    if (this.#abortController === undefined) {
      this.#abortController = new AbortController();
      this.#abortController.signal.addEventListener("abort", () => {
        this.dispose();
      });
    }
    return this.#abortController.signal;
  }

  protected disposeTimersHandles(): void {
    for (const handle of this.#timersHandles) {
      handle.dispose();
    }
    this.#timersHandles.clear();
  }

  private disposeAddons(): void {
    for (const addon of this.#appliedAddons) {
      addon.dispose();
    }
    this.#appliedAddons.clear();
  }

  dispose(): void {
    if (this.#isDisposed) {
      return;
    }
    if (this.#abortController !== undefined) {
      this.#abortController.abort("@solidora/time runtime is being disposed");
    }
    this.disposeTimersHandles();
    this.disposeAddons();
    this.#isDisposed = true;
  }

  [Symbol.dispose](): void {
    this.dispose();
  }

  protected get localTimezone(): TimezoneDefinition {
    return this.#localTimezone;
  }

  get clock(): IClock<TDate> {
    return this;
  }
  get scheduler(): IScheduler {
    return this;
  }
  get timers(): ITimers {
    return this;
  }
  get microtasks(): IMicrotasks {
    return this;
  }
  get converter(): IConverter<TDate> {
    return this;
  }
  abstract get timings(): ITimings;

  protected static ensureTimerDisposalOnAbort(
    handle: IScheduledHandle,
    options?: ITimerOptions,
  ): void {
    if (options?.signal) {
      if (options.signal.aborted) {
        handle.dispose();
      } else {
        const onAbort = () => handle.dispose();
        options.signal.addEventListener("abort", onAbort, { once: true });
      }
    }
  }

  abstract clearTimer(handle: IScheduledHandle): void;
  abstract once(
    delay: IDurationSpec,
    callback: () => void,
    options?: ITimerOptions,
  ): IScheduledHandle;
  abstract every(
    delay: IDurationSpec,
    callback: () => void,
    options?: ITimerOptions,
  ): IScheduledHandle;
  abstract recurring(
    callback: () => IDurationSpec | false,
    initialDelay?: IDurationSpec,
    options?: ITimerOptions,
  ): IScheduledHandle;

  wait(delay: IDurationSpec, options?: ITimerOptions): Promise<void> {
    this.assertIsNotDisposed();
    return new Promise((resolve) => {
      this.once(delay, () => resolve(), options);
    });
  }

  abstract queue(callback: () => void): void;

  hostTimezone(): TimezoneDefinition {
    return SystemHelper.getRealHostTimezone();
  }

  get timezone(): string {
    return this.#localTimezone;
  }

  abstract timestampNow(): EpochMilliseconds;
  abstract monotonicNow(): MonotonicMilliseconds;
  abstract get monotonicOrigin(): EpochMilliseconds;
  abstract localNow(): TDate;
  abstract utcNow(): TDate;

  /** This runtime's calendar scheme. */
  get calendarScheme(): ICalendarScheme<TDate> {
    return this.#calendarScheme;
  }

  withTimezone(localTimezone: TimezoneDefinition): this {
    this.#localTimezone = localTimezone;
    return this;
  }

  /**
   * Converts `time` to normalized UTC `TDate`.
   * @returns UTC `TDate`.
   */
  convertToUtc = (time: string | EpochMilliseconds | TDate): TDate => {
    // Through a timestamp: the result is always a fresh, canonical instance, whatever the input.
    return this.utcFromTimestamp(this.convertToEpochTimestampImpl(time));
  };

  /**
   * Converts `time` to normalized local `TDate`.
   * @returns Local `TDate`.
   */
  convertToLocal = (time: string | EpochMilliseconds | TDate): TDate => {
    // Through a timestamp: the result is always a fresh, canonical instance, whatever the input.
    return this.localFromTimestamp(this.#localTimezone, this.convertToEpochTimestampImpl(time));
  };

  /** The adapter's date library. */
  protected get library(): AnyDateLibrary<TDate> {
    return this.#library;
  }

  protected utcFromTimestamp(timestamp: EpochMilliseconds): TDate {
    return this.#library.utcFromTimestamp(timestamp);
  }

  /** @throws If the library is UTC-only, or `timezone` is unknown. */
  protected localFromTimestamp(timezone: TimezoneDefinition, timestamp: EpochMilliseconds): TDate {
    return this.#library.localFromTimestamp?.(timezone, timestamp) ?? notSupported();
  }

  protected convertToEpochTimestampImpl(
    time: string | EpochMilliseconds | number | TDate,
  ): EpochMilliseconds {
    return this.#library.toTimestamp(time);
  }
}
