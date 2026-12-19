import type { IDurationSpec } from "../helpers/branded-types.ts";
import type {
  ICalendarScheme,
  IClock,
  IMicrotasks,
  IScheduledHandle,
  ITimers,
  ITimings,
  IUtcOnlyClock,
} from "../types/types.ts";

/** What an addon may use of the time provider it is attached to. */
export interface IAddonHost<TDate> {
  /** The provider's clock; `IClock` when its adapter supports local time. */
  readonly clock: IUtcOnlyClock<TDate> | IClock<TDate>;
  readonly timers: ITimers;
  readonly microtasks: IMicrotasks;
  readonly timings: ITimings;
  readonly calendarScheme: ICalendarScheme<TDate>;
  /** @throws If the provider is disposed. */
  assertIsNotDisposed(): void;
}

/**
 * Entries an addon owns on a deterministic provider: they fire with the clock like timers, but
 * apart from them (no other addon or timer API sees them).
 */
export interface IAddonQueue {
  /** Runs `callback` once after `delay`; the clock reaches it like any timer. */
  schedule(delay: IDurationSpec, callback: () => void): IScheduledHandle;
  /** Number of pending entries. */
  readonly pendingCount: number;
  /** Removes up to `maxCount` pending entries and returns their callbacks, oldest first. */
  takeOut(maxCount: number): (() => void)[];
}

/** What an addon may use of a deterministic time provider. */
export interface IDeterministicAddonHost<TDate> extends IAddonHost<TDate> {
  /** Creates a queue only the caller can reach. */
  createQueue(): IAddonQueue;
}

/**
 * A type-level rule run on the created provider's type, matching an addon's `complete()`: extend
 * it and set `result` from `this["provider"]`.
 */
export interface IAddonTypeRule {
  readonly provider: unknown;
  readonly result: unknown;
}

/** The rule of an addon without `complete()`: adds nothing. */
export interface INoAddonTypeRule extends IAddonTypeRule {
  readonly result: unknown;
}

/** Applies `TRule` to `TProvider`. */
type ApplyRule<TRule extends IAddonTypeRule, TProvider> = (TRule & {
  readonly provider: TProvider;
})["result"];

// Each result goes in a parameter, so one rule's `unknown` doesn't swallow the others in a union.
type RuleResultParameters<TRules extends IAddonTypeRule, TProvider> = TRules extends IAddonTypeRule
  ? (result: ApplyRule<TRules, TProvider>) => void
  : never;

/** `TProvider` plus what each rule of the `TRules` union adds to it. */
export type WithAddonTypeRules<TProvider, TRules extends IAddonTypeRule> = TProvider &
  (RuleResultParameters<TRules, TProvider> extends (result: infer TResults) => void
    ? TResults
    : never);

interface IAddonBase<TRule extends IAddonTypeRule> {
  /** Names the addon in errors; `use()` throws when two addons share a name. */
  readonly name: string;
  /**
   * Adds more once every addon is attached, from what the provider then has (e.g. aliases of
   * another addon's members); its result is merged like {@link IAddon.attach}'s.
   */
  complete?(provider: object): object | undefined;
  /** Type only, never set: the {@link IAddonTypeRule} matching `complete()`. */
  readonly typeRule?: TRule;
}

/**
 * An addon for any time provider. `attach` runs once per created provider and returns what the
 * addon adds to it: nested objects are merged into the provider's existing ones (e.g.
 * `{ scheduler: { idle } }` adds `scheduler.idle`), other values are added as they are.
 */
export interface IAddon<
  TDate,
  TSurface extends object,
  TRule extends IAddonTypeRule = INoAddonTypeRule,
> extends IAddonBase<TRule> {
  attach(host: IAddonHost<TDate>): TSurface;
}

/** An addon that needs a deterministic time provider; see {@link IAddon}. */
export interface IDeterministicAddon<
  TDate,
  TSurface extends object,
  TRule extends IAddonTypeRule = INoAddonTypeRule,
> extends IAddonBase<TRule> {
  attach(host: IDeterministicAddonHost<TDate>): TSurface;
}

/** An addon, or a function returning one with its default options. */
export type AddonOrFactory<TAddon> = TAddon | (() => TAddon);

/** Resolves an {@link AddonOrFactory} to the addon. */
export function resolveAddon<TAddon>(addon: AddonOrFactory<TAddon>): TAddon {
  return typeof addon === "function" ? (addon as () => TAddon)() : addon;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" && value !== null && Object.getPrototypeOf(value) === Object.prototype
  );
}

/** Whether `value` merges into `existing` rather than being added in its place. */
function isMergeable(existing: unknown, value: unknown): existing is object {
  return typeof existing === "object" && existing !== null && isPlainObject(value);
}

function defineAddonMember(target: object, key: string, value: unknown): void {
  Object.defineProperty(target, key, {
    value,
    enumerable: true,
    configurable: false,
    writable: false,
  });
}

/**
 * Adds `surface` to `target`, merging plain objects into existing objects.
 * @throws If a member already exists on `target`.
 */
function mergeAddonSurface(target: object, surface: object, addonName: string, path: string): void {
  for (const [key, value] of Object.entries(surface)) {
    const existing: unknown = (target as Record<string, unknown>)[key];
    const memberPath = path + key;
    if (isMergeable(existing, value)) {
      mergeAddonSurface(existing, value, addonName, `${memberPath}.`);
    } else if (key in target) {
      throw new Error(`Addon '${addonName}' adds '${memberPath}', which the provider already has`);
    } else {
      defineAddonMember(target, key, value);
    }
  }
}

/** The runtime members a host forwards. */
interface IHostRuntime<TDate> {
  readonly clock: IUtcOnlyClock<TDate> | IClock<TDate>;
  readonly scheduler: { readonly timers: ITimers; readonly microtasks: IMicrotasks };
  readonly timings: ITimings;
  readonly calendarScheme: ICalendarScheme<TDate>;
  assertIsNotDisposed(): void;
}

interface IDeterministicHostRuntime<TDate> extends IHostRuntime<TDate> {
  createAddonQueue(): IAddonQueue;
}

/** {@link IAddonHost} over a runtime, reading each member when asked. */
export class AddonHost<TDate> implements IAddonHost<TDate> {
  readonly #runtime: IHostRuntime<TDate>;
  constructor(runtime: IHostRuntime<TDate>) {
    this.#runtime = runtime;
  }
  get clock(): IUtcOnlyClock<TDate> | IClock<TDate> {
    return this.#runtime.clock;
  }
  get timers(): ITimers {
    return this.#runtime.scheduler.timers;
  }
  get microtasks(): IMicrotasks {
    return this.#runtime.scheduler.microtasks;
  }
  get timings(): ITimings {
    return this.#runtime.timings;
  }
  get calendarScheme(): ICalendarScheme<TDate> {
    return this.#runtime.calendarScheme;
  }
  assertIsNotDisposed(): void {
    this.#runtime.assertIsNotDisposed();
  }
}

/** {@link IDeterministicAddonHost} over a deterministic runtime. */
export class DeterministicAddonHost<TDate>
  extends AddonHost<TDate>
  implements IDeterministicAddonHost<TDate>
{
  readonly #runtime: IDeterministicHostRuntime<TDate>;
  constructor(runtime: IDeterministicHostRuntime<TDate>) {
    super(runtime);
    this.#runtime = runtime;
  }
  createQueue(): IAddonQueue {
    return this.#runtime.createAddonQueue();
  }
}

/** Attaches `addons` to `runtime` in order, then lets them complete. */
export function attachAddons<TDate, THost extends IAddonHost<TDate>>(
  runtime: object,
  host: THost,
  addons: readonly {
    readonly name: string;
    attach(host: THost): object;
    complete?(provider: object): object | undefined;
  }[],
): void {
  for (const addon of addons) {
    mergeAddonSurface(runtime, addon.attach(host), addon.name, "");
  }
  for (const addon of addons) {
    const more = addon.complete?.(runtime);
    if (more !== undefined) mergeAddonSurface(runtime, more, addon.name, "");
  }
}
