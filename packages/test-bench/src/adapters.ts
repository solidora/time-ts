import {
  createTimeProvider,
  type IAdapter,
  type ITimeProvider,
  type IUtcOnlyAdapter,
  type IUtcOnlyTimeProvider,
} from "@solidora/time";
import { adapter as dayjs } from "@solidora/time-adapter-dayjs";
import { adapter as luxon } from "@solidora/time-adapter-luxon";
import { adapter as moment } from "@solidora/time-adapter-moment";
import { adapter as momentTimezone } from "@solidora/time-adapter-moment-timezone";
import { adapter as native } from "@solidora/time-adapter-native";
import { adapter as temporal } from "@solidora/time-adapter-temporal";
import { TIMEZONE } from "./harness.ts";

/** The UTC-only adapters, by name. */
export const utcOnlyAdapters: ReadonlyArray<readonly [string, IUtcOnlyAdapter<unknown>]> = [
  ["native", native as IUtcOnlyAdapter<unknown>],
  ["moment", moment as IUtcOnlyAdapter<unknown>],
];

/** The adapters with timezones, by name. */
export const timezoneAdapters: ReadonlyArray<readonly [string, IAdapter<unknown>]> = [
  ["dayjs", dayjs as IAdapter<unknown>],
  ["luxon", luxon as IAdapter<unknown>],
  ["moment-timezone", momentTimezone as IAdapter<unknown>],
  ["temporal", temporal as IAdapter<unknown>],
];

/** A production provider (`asNative()`) in a timezone, for each adapter that has them. */
export const timezoneProviders: ReadonlyArray<readonly [string, ITimeProvider<unknown>]> =
  timezoneAdapters.map(([library, adapter]) => [
    library,
    createTimeProvider(adapter).asNative().withTimezone(TIMEZONE).create(),
  ]);

/** A production provider for every adapter. */
export const providers: ReadonlyArray<readonly [string, IUtcOnlyTimeProvider<unknown>]> = [
  ...utcOnlyAdapters.map(
    ([library, adapter]) => [library, createTimeProvider(adapter).asNative().create()] as const,
  ),
  ...timezoneProviders,
];
