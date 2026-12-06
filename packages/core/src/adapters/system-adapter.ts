import type {
  IRuntime,
  ISystemAdapter,
  IUtcOnlyRuntime,
  IUtcOnlySystemAdapter,
  TimezoneDefinition,
} from "../types/types.ts";

/** Base system-time adapter. */
export abstract class BaseSystemAdapter<TDate> implements ISystemAdapter<TDate> {
  readonly supportsLocalTime = true as const;

  /** Constructor for the system runtime. */
  protected abstract readonly SystemRuntimeCtor: new (
    localTimezone: TimezoneDefinition,
  ) => IRuntime<TDate>;

  createSystemRuntime(localTimezone: TimezoneDefinition): IRuntime<TDate> {
    return new this.SystemRuntimeCtor(localTimezone);
  }
}

/** Base UTC-only system-time adapter. */
export abstract class BaseUtcOnlySystemAdapter<TDate> implements IUtcOnlySystemAdapter<TDate> {
  readonly supportsLocalTime = false as const;

  /** Constructor for the system runtime. */
  protected abstract readonly SystemRuntimeCtor: new (
    localTimezone: TimezoneDefinition,
  ) => IUtcOnlyRuntime<TDate>;

  #utcTimezone: TimezoneDefinition = "Etc/UTC";

  createSystemRuntime(): IUtcOnlyRuntime<TDate> {
    return new this.SystemRuntimeCtor(this.#utcTimezone);
  }
}
