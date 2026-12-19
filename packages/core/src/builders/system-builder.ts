import type {
  IRuntime,
  IAdapter,
  ITimeProvider,
  IUtcOnlyAdapter,
  TimezoneDefinition,
} from "../types/types.ts";
import type {
  AddonBuilderFactory,
  PublicBuilderSurface,
  IAddonBuilder,
  ISystemPluggedRuntimeBuilder,
  ISystemAddon,
  IRuntimeBuilder,
  IUtcOnlySystemPluggedRuntimeBuilder,
} from "./builders.ts";
import { BaseRuntimeBuilder } from "./builder-base.ts";
import { SystemRuntime } from "../runtimes/system-runtime.ts";

type AnySystemAdapter<TDate> = IAdapter<TDate> | IUtcOnlyAdapter<TDate>;

class SystemPluggedRuntimeBuilder<TDate>
  extends BaseRuntimeBuilder<AnySystemAdapter<TDate>>
  implements ISystemPluggedRuntimeBuilder<TDate>
{
  #addonBuilders: IAddonBuilder<ISystemAddon<TDate>>[] = [];

  constructor(adapter: AnySystemAdapter<TDate>, localTimezone: TimezoneDefinition) {
    super(adapter, localTimezone);
  }

  use<TAddon extends ISystemAddon<TDate>, TBuilderExtra = unknown>(
    addonBuilderFactory: AddonBuilderFactory<TDate, TAddon, TBuilderExtra>,
  ): ISystemPluggedRuntimeBuilder<TDate, TAddon> & PublicBuilderSurface<TBuilderExtra> {
    const addonBuilder: IAddonBuilder<ISystemAddon<TDate>> = addonBuilderFactory();
    BaseRuntimeBuilder.assertNoAddonCollision(this, addonBuilder);
    this.#addonBuilders.push(addonBuilder);
    BaseRuntimeBuilder.spliceAddonExtras(this, addonBuilder);
    return this as unknown as ISystemPluggedRuntimeBuilder<TDate, TAddon> &
      PublicBuilderSurface<TBuilderExtra>;
  }

  create(): ITimeProvider<TDate> {
    const adapter = this.adapter;
    const runtime: IRuntime<TDate> = new SystemRuntime(
      adapter.supportsLocalTime ? this.localTimezone : "Etc/UTC",
      adapter.library,
    );
    for (const addonBuilder of this.#addonBuilders) {
      addonBuilder.create().applyToRuntime(runtime);
    }
    return Object.freeze(runtime);
  }
}

/** Default {@link IRuntimeBuilder} implementation. */
export class RuntimeBuilder implements IRuntimeBuilder {
  /*
    The underlying runtime objects always have the full capability regardless of which overload matched.
    Only the declared type at this boundary is restricted for IUtcOnlyAdapter adapters, so this widening is safe.
  */
  for<TDate>(adapter: IUtcOnlyAdapter<TDate>): IUtcOnlySystemPluggedRuntimeBuilder<TDate>;
  for<TDate>(adapter: IAdapter<TDate>): ISystemPluggedRuntimeBuilder<TDate>;
  for<TDate>(
    adapter: AnySystemAdapter<TDate>,
  ): ISystemPluggedRuntimeBuilder<TDate> | IUtcOnlySystemPluggedRuntimeBuilder<TDate> {
    return new SystemPluggedRuntimeBuilder(adapter, "Etc/UTC");
  }
}

/**
 * Entry point for building a system time provider.
 *
 * @example
 * ```ts
 * const timeProvider = createTimeProvider.for(dayjsAdapter).create();
 * ```
 */
export const createTimeProvider: IRuntimeBuilder = new RuntimeBuilder();
