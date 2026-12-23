/*
  Clock reads, on the production provider (`@solidora/time`, `asNative()`) unless named otherwise:
  what an application calls on every request. Each adapter puts its own date library behind the
  same calls, so each is measured. They ask the host for the time: the CPU simulation leaves that
  system call out and measures the work around it.
*/
import { createTimeProvider } from "@solidora/time";
import { createTimeProvider as createTestTimeProvider } from "@solidora/time/deterministic";
import { adapter as native } from "@solidora/time-adapter-native";
import { adapter as temporal } from "@solidora/time-adapter-temporal";
import { test } from "vite-plus/test";
import { providers, timezoneProviders } from "./adapters.ts";
import { START, TIMEZONE, keep } from "./harness.ts";

const READS = 100;

test("clock.timestampNow", async ({ bench }) => {
  const { clock } = createTimeProvider(native).asNative().create();
  await bench("clock.timestampNow", () => {
    for (let i = 0; i < READS; i++) keep(clock.timestampNow());
  }).run();
});

test("clock.monotonicNow", async ({ bench }) => {
  const { clock } = createTimeProvider(native).asNative().create();
  await bench("clock.monotonicNow", () => {
    for (let i = 0; i < READS; i++) keep(clock.monotonicNow());
  }).run();
});

test("clock.utcNow", async ({ bench }) => {
  for (const [library, { clock }] of providers) {
    await bench(`clock.utcNow (${library})`, () => {
      for (let i = 0; i < READS; i++) keep(clock.utcNow());
    }).run();
  }
});

test("clock.localNow", async ({ bench }) => {
  for (const [library, { clock }] of timezoneProviders) {
    await bench(`clock.localNow (${library})`, () => {
      for (let i = 0; i < READS; i++) keep(clock.localNow());
    }).run();
  }
});

test("clock.localNow on a manual provider", async ({ bench }) => {
  const { clock } = createTestTimeProvider(temporal)
    .asManual((options) => options.withInitialTime(START))
    .withTimezone(TIMEZONE)
    .create();
  await bench("clock.localNow on a manual provider (temporal)", () => {
    for (let i = 0; i < READS; i++) keep(clock.localNow());
  }).run();
});
