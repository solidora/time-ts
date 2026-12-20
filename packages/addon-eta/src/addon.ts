import type { IAddon } from "@solidora/time";
import { createEtaApi } from "./eta-api.ts";
import type { WithEtaApi } from "./types.ts";

/**
 * ETA addon. Adds `eta`.
 * @returns The addon.
 */
export function addon<TDate>(): IAddon<TDate, WithEtaApi<TDate>> {
  return { name: "eta", attach: (host) => ({ eta: createEtaApi(host) }) };
}
