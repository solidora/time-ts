import { resolveAddon, type AddonOrFactory } from "../addons/addon.ts";
import type { TimezoneDefinition } from "../types/types.ts";
import { SystemHelper } from "../runtimes/runtime-base.ts";

/** Shared timezone builder base. */
export abstract class BaseRuntimeBuilder<TAdapter> {
  #adapter: TAdapter;
  #localTimezone: TimezoneDefinition;
  #shouldUseHostLocalTimezone: boolean;

  static defaultTimezone: TimezoneDefinition = "Etc/UTC";

  constructor(adapter: TAdapter, localTimezone: TimezoneDefinition) {
    if (!adapter) {
      throw new Error("The given adapter is not defined");
    }
    this.#adapter = adapter;
    this.#localTimezone = localTimezone;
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
   * Adds `addon`, or the addon it returns.
   * @throws If an addon of the same name was already added.
   */
  add(addon: AddonOrFactory<TAddon>): void {
    const resolved = resolveAddon(addon);
    if (this.#addons.some((existing) => existing.name === resolved.name)) {
      throw new Error(`Addon '${resolved.name}' is already used`);
    }
    this.#addons.push(resolved);
  }
}
