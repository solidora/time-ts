/** Deterministic compatibility addon.
 * @module */
import type { IAddon } from "@solidora/time";
import { compatAliases, createCompatApi } from "./compat-api.ts";
import type { ICompatAliasesRule, WithCompatApi } from "./types.ts";

export type {
  ICompatAliasesRule,
  ICompatApi,
  ICompatPerformance,
  IPerformanceEntry,
  PerformanceEntryType,
  WithCompatAnimationFrameAliases,
  WithCompatApi,
  WithCompatIdleAliases,
} from "./types.ts";

/**
 * Compat addon for deterministic time providers. Adds `compat`, plus native-shaped aliases of the
 * idle and animation-frame addons when the provider has them.
 * @returns The addon.
 */
export function addon<TDate>(): IAddon<TDate, WithCompatApi<TDate>, ICompatAliasesRule> {
  return {
    name: "compat",
    // performance.getEntries() reads the provider's own timings: the host's would not be deterministic.
    attach: (host) => ({ compat: createCompatApi(host, false) }),
    complete: compatAliases,
  };
}
export default addon;
