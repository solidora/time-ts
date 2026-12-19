import type { IAddonHost } from "@solidora/time";
import { EtaTrackBuilder } from "./eta-tracker.ts";
import type { IEtaApi, IEtaTrackBuilder } from "./types.ts";

/** Creates the API behind `timeProvider.eta`. */
export function createEtaApi<TDate>(host: IAddonHost<TDate>): IEtaApi<TDate> {
  return { estimate: (): IEtaTrackBuilder => new EtaTrackBuilder(host) };
}
