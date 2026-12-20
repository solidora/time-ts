import type { IAdapter, ITimeProvider, IUtcOnlyAdapter } from "../types/types.ts";
import type {
  INativeRuntimeBuilder,
  ISystemPluggedRuntimeBuilder,
  IUtcOnlySystemPluggedRuntimeBuilder,
} from "./builders.ts";
import { AddonHost, attachAddons, type IAddon, type IAddonTypeRule } from "../addons/addon.ts";
import { AddonList, assertAdapter, BaseRuntimeBuilder } from "./builder-base.ts";
import { SystemRuntime } from "../runtimes/system-runtime.ts";

type AnySystemAdapter<TDate> = IAdapter<TDate> | IUtcOnlyAdapter<TDate>;

class NativeRuntimeBuilder<TDate>
  extends BaseRuntimeBuilder<AnySystemAdapter<TDate>>
  implements INativeRuntimeBuilder<TDate>
{
  readonly #addons: readonly IAddon<TDate, object>[];

  constructor(adapter: AnySystemAdapter<TDate>, addons: readonly IAddon<TDate, object>[]) {
    super(adapter);
    this.#addons = addons;
  }

  create(): ITimeProvider<TDate> {
    const adapter = this.adapter;
    const runtime = new SystemRuntime(
      adapter.supportsLocalTime ? this.localTimezone : "Etc/UTC",
      adapter.library,
    );
    const addons = this.#addons;
    if (addons.length > 0) attachAddons(runtime, new AddonHost(runtime), addons);
    return Object.freeze(runtime);
  }
}

class SystemPluggedRuntimeBuilder<TDate> implements ISystemPluggedRuntimeBuilder<TDate> {
  readonly #adapter: AnySystemAdapter<TDate>;
  readonly #addons = new AddonList<IAddon<TDate, object>>();

  constructor(adapter: AnySystemAdapter<TDate>) {
    this.#adapter = assertAdapter(adapter);
  }

  use<TSurface extends object, TRule extends IAddonTypeRule>(
    addon: IAddon<TDate, TSurface, TRule>,
  ): ISystemPluggedRuntimeBuilder<TDate, TSurface, TRule> {
    this.#addons.add(addon);
    return this as unknown as ISystemPluggedRuntimeBuilder<TDate, TSurface, TRule>;
  }

  asNative(): INativeRuntimeBuilder<TDate> {
    return Object.freeze(new NativeRuntimeBuilder(this.#adapter, [...this.#addons.addons]));
  }
}

/**
 * Starts building a system time provider on `adapter`.
 * @param adapter The adapter.
 * @returns The builder.
 * @example
 * ```ts
 * const timeProvider = createTimeProvider(adapter).asNative().create();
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
  return new SystemPluggedRuntimeBuilder(adapter);
}
