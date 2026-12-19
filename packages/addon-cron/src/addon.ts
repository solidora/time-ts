import type { IAddon } from "@solidora/time";
import { CronApi } from "./cron-api.ts";
import type { WithCronApi } from "./types.ts";

/**
 * Cron addon. Adds `scheduler.cron`.
 * @returns The addon.
 */
export function addon<TDate>(): IAddon<TDate, WithCronApi<TDate>> {
  return { name: "cron", attach: (host) => ({ scheduler: { cron: new CronApi<TDate>(host) } }) };
}
