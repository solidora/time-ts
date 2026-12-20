import type { IAddon } from "@solidora/time";
import { compatAliases, createCompatApi } from "./compat-api.ts";
import type { ICompatAliasesRule, WithCompatApi } from "./types.ts";

/**
 * Compat addon. Adds `compat`, plus native-shaped aliases of the idle and animation-frame addons
 * when the provider has them.
 * @returns The addon.
 */
export function addon<TDate>(): IAddon<TDate, WithCompatApi<TDate>, ICompatAliasesRule> {
  return {
    name: "compat",
    attach: (host) => ({ compat: createCompatApi(host, true) }),
    complete: compatAliases,
  };
}
