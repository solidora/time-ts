/*
  Date conversions on the production provider, for each adapter: parsing ISO strings into UTC
  dates, and turning timestamps into local dates.
*/
import type { EpochMilliseconds } from "@solidora/time";
import { test } from "vite-plus/test";
import { providers, timezoneProviders } from "./adapters.ts";
import { ISO_INPUTS, keep } from "./harness.ts";

const TIMESTAMP_INPUTS = ISO_INPUTS.map((iso) => Date.parse(iso) as EpochMilliseconds);

test("converter.convertToUtc", async ({ bench }) => {
  for (const [library, { converter }] of providers) {
    await bench(`converter.convertToUtc from an ISO string (${library})`, () => {
      for (const iso of ISO_INPUTS) keep(converter.convertToUtc(iso));
    }).run();
  }
});

test("converter.convertToLocal", async ({ bench }) => {
  for (const [library, { converter }] of timezoneProviders) {
    await bench(`converter.convertToLocal from a timestamp (${library})`, () => {
      for (const timestamp of TIMESTAMP_INPUTS) keep(converter.convertToLocal(timestamp));
    }).run();
  }
});
