import type {
  IAdapter,
  ITimeProvider,
  IUtcOnlyAdapter,
  TimezoneDefinition,
} from "../types/types.ts";
import type {
  ISystemPluggedRuntimeBuilder,
  IUtcOnlySystemPluggedRuntimeBuilder,
} from "./builders.ts";
import {
  AddonHost,
  attachAddons,
  type AddonOrFactory,
  type IAddon,
  type IAddonTypeRule,
} from "../addons/addon.ts";
import { AddonList, BaseRuntimeBuilder } from "./builder-base.ts";
import { SystemRuntime } from "../runtimes/system-runtime.ts";

type AnySystemAdapter<TDate> = IAdapter<TDate> | IUtcOnlyAdapter<TDate>;

class SystemPluggedRuntimeBuilder<TDate>
  extends BaseRuntimeBuilder<AnySystemAdapter<TDate>>
  implements ISystemPluggedRuntimeBuilder<TDate>
{
  readonly #addons = new AddonList<IAddon<TDate, object>>();

  constructor(adapter: AnySystemAdapter<TDate>, localTimezone: TimezoneDefinition) {
    super(adapter, localTimezone);
  }

  use<TSurface extends object, TRule extends IAddonTypeRule>(
    addon: AddonOrFactory<IAddon<TDate, TSurface, TRule>>,
  ): ISystemPluggedRuntimeBuilder<TDate, TSurface, TRule> {
    this.#addons.add(addon);
    return this as unknown as ISystemPluggedRuntimeBuilder<TDate, TSurface, TRule>;
  }

  create(): ITimeProvider<TDate> {
    const adapter = this.adapter;
    const runtime = new SystemRuntime(
      adapter.supportsLocalTime ? this.localTimezone : "Etc/UTC",
      adapter.library,
    );
    const { addons } = this.#addons;
    if (addons.length > 0) attachAddons(runtime, new AddonHost(runtime), addons);
    return Object.freeze(runtime);
  }
}

/**
 * Starts building a system time provider on `adapter`.
 * @param adapter The adapter.
 * @returns The builder.
 * @example
 * ```ts
 * const timeProvider = createTimeProvider(adapter).create();
 * ```
 */
export function createTimeProvider<TDate>(
  adapter: IUtcOnlyAdapter<TDate>,
): IUtcOnlySystemPluggedRuntimeBuilder<TDate>;
/**
 * Starts building a system time provider on `adapter`.
 * @param adapter The adapter.
 * @returns The builder.
 */
export function createTimeProvider<TDate>(
  adapter: IAdapter<TDate>,
): ISystemPluggedRuntimeBuilder<TDate>;
export function createTimeProvider<TDate>(
  adapter: AnySystemAdapter<TDate>,
): ISystemPluggedRuntimeBuilder<TDate> | IUtcOnlySystemPluggedRuntimeBuilder<TDate> {
  // The runtime always has every capability: only the declared type narrows for UTC-only adapters.
  return new SystemPluggedRuntimeBuilder(adapter, "Etc/UTC");
}
