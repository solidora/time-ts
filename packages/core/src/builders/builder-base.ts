import type { TimezoneDefinition } from "../types/types.ts";
import { SystemHelper } from "../runtimes/runtime-base.ts";

/**
 * Checks that `adapter` is given.
 * @throws If `adapter` is not defined.
 */
export function assertAdapter<TAdapter>(adapter: TAdapter): TAdapter {
  if (!adapter) {
    throw new Error("The given adapter is not defined");
  }
  return adapter;
}

/** Shared base of the mode builders: adapter and timezone settings. */
export abstract class BaseRuntimeBuilder<TAdapter> {
  #adapter: TAdapter;
  #localTimezone: TimezoneDefinition;
  #shouldUseHostLocalTimezone: boolean;

  static defaultTimezone: TimezoneDefinition = "Etc/UTC";

  constructor(adapter: TAdapter) {
    this.#adapter = adapter;
    this.#localTimezone = BaseRuntimeBuilder.defaultTimezone;
    this.#shouldUseHostLocalTimezone = false;
  }

  protected get adapter(): TAdapter {
    return this.#adapter;
  }

  protected get localTimezone() {
    return this.#shouldUseHostLocalTimezone
      ? SystemHelper.getRealHostTimezone()
      : this.#localTimezone;
  }

  protected set localTimezone(value: TimezoneDefinition) {
    this.#localTimezone = value;
  }

  withTimezone(timezone: TimezoneDefinition): this {
    this.localTimezone = timezone;
    this.#shouldUseHostLocalTimezone = false;
    return this;
  }

  withDefaultTimezone(): this {
    this.localTimezone = BaseRuntimeBuilder.defaultTimezone;
    this.#shouldUseHostLocalTimezone = false;
    return this;
  }

  withHostTimezone(): this {
    this.#shouldUseHostLocalTimezone = true;
    return this;
  }
}

/** Addons added by `use()`, in order. */
export class AddonList<TAddon extends { readonly name: string }> {
  readonly #addons: TAddon[] = [];

  get addons(): readonly TAddon[] {
    return this.#addons;
  }

  /**
   * Adds `addon`.
   * @throws {TypeError} If `addon` is a function: its factory was passed uncalled.
   * @throws If an addon of the same name was already added.
   */
  add(addon: TAddon): void {
    if (typeof addon === "function") {
      throw new TypeError("use() takes an addon: call the addon factory, e.g. use(addon())");
    }
    if (this.#addons.some((existing) => existing.name === addon.name)) {
      throw new Error(`Addon '${addon.name}' is already used`);
    }
    this.#addons.push(addon);
  }
}
