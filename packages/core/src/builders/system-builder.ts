import type { IAdapter, ITimeProvider, IUtcOnlyAdapter } from "../types/types.ts";
import type {
  INativeTimeProviderBuilder,
  ITimeProviderBuilder,
  IUtcOnlyTimeProviderBuilder,
} from "./builders.ts";
import { AddonHost, attachAddons, type IAddon, type IAddonTypeRule } from "../addons/addon.ts";
import { AddonList, assertAdapter, BaseModeBuilder } from "./builder-base.ts";
import { SystemRuntime } from "../runtimes/system-runtime.ts";

type AnySystemAdapter<TDate> = IAdapter<TDate> | IUtcOnlyAdapter<TDate>;

class NativeTimeProviderBuilder<TDate>
  extends BaseModeBuilder<AnySystemAdapter<TDate>>
  implements INativeTimeProviderBuilder<TDate>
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

class TimeProviderBuilder<TDate> implements ITimeProviderBuilder<TDate> {
  readonly #adapter: AnySystemAdapter<TDate>;
  readonly #addons = new AddonList<IAddon<TDate, object>>();

  constructor(adapter: AnySystemAdapter<TDate>) {
    this.#adapter = assertAdapter(adapter);
  }

  use<TSurface extends object, TRule extends IAddonTypeRule>(
    addon: IAddon<TDate, TSurface, TRule>,
  ): ITimeProviderBuilder<TDate, TSurface, TRule> {
    this.#addons.add(addon);
    return this as unknown as ITimeProviderBuilder<TDate, TSurface, TRule>;
  }

  asNative(): INativeTimeProviderBuilder<TDate> {
    return Object.freeze(new NativeTimeProviderBuilder(this.#adapter, [...this.#addons.addons]));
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
): IUtcOnlyTimeProviderBuilder<TDate>;
/**
 * Starts building a system time provider on `adapter`.
 * @param adapter The adapter.
 * @returns The builder.
 */
export function createTimeProvider<TDate>(adapter: IAdapter<TDate>): ITimeProviderBuilder<TDate>;
export function createTimeProvider<TDate>(
  adapter: AnySystemAdapter<TDate>,
): ITimeProviderBuilder<TDate> | IUtcOnlyTimeProviderBuilder<TDate> {
  // The runtime always has every capability: only the declared type narrows for UTC-only adapters.
  return new TimeProviderBuilder(adapter);
}
