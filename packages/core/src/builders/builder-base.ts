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

/** Builds the time provider of a chosen mode. Immutable: each setting returns a new builder. */
export class ModeBuilder<TProvider> {
  readonly #createProvider: (timezone: TimezoneDefinition) => TProvider;
  readonly #resolveTimezone: () => TimezoneDefinition;

  constructor(
    createProvider: (timezone: TimezoneDefinition) => TProvider,
    resolveTimezone: () => TimezoneDefinition = () => "Etc/UTC",
  ) {
    this.#createProvider = createProvider;
    this.#resolveTimezone = resolveTimezone;
    Object.freeze(this);
  }

  withTimezone(timezone: TimezoneDefinition): ModeBuilder<TProvider> {
    return new ModeBuilder(this.#createProvider, () => timezone);
  }

  withDefaultTimezone(): ModeBuilder<TProvider> {
    return new ModeBuilder(this.#createProvider);
  }

  withHostTimezone(): ModeBuilder<TProvider> {
    return new ModeBuilder(this.#createProvider, () => SystemHelper.getRealHostTimezone());
  }

  create(): TProvider {
    return this.#createProvider(this.#resolveTimezone());
  }
}

/**
 * Returns a copy of `addons` with `addon` added.
 * @throws {TypeError} If `addon` is a function: its factory was passed uncalled.
 * @throws If an addon of the same name was already added.
 */
export function withAddon<TAddon extends { readonly name: string }>(
  addons: readonly TAddon[],
  addon: TAddon,
): readonly TAddon[] {
  if (typeof addon === "function") {
    throw new TypeError("use() takes an addon: call the addon factory, e.g. use(addon())");
  }
  if (addons.some((existing) => existing.name === addon.name)) {
    throw new Error(`Addon '${addon.name}' is already used`);
  }
  return [...addons, addon];
}
