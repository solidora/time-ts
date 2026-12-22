/*
  Clock reads on the production provider (`@solidora/time`, `asNative()`): what an application
  calls on every request. Each adapter puts its own date library behind the same calls, so each is
  measured. They ask the host for the time: the CPU simulation leaves that system call out and
  measures the work around it.
*/
import { createTimeProvider } from "@solidora/time";
import { adapter as native } from "@solidora/time-adapter-native";
import { test } from "vite-plus/test";
import { providers, timezoneProviders } from "./adapters.ts";
import { keep } from "./harness.ts";

const READS = 100;

test("clock.timestampNow", async ({ bench }) => {
  const { clock } = createTimeProvider(native).asNative().create();
  await bench("clock.timestampNow", () => {
    for (let i = 0; i < READS; i++) keep(clock.timestampNow());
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
