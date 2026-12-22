/*
  The production provider (`@solidora/time`, `asNative()`): what an application calls on every
  request. Each adapter puts its own date library behind the same calls, so each is measured.
  The clock reads ask the host for the time: the CPU simulation leaves that system call out and
  measures the work around it.
*/
import {
  createTimeProvider,
  type EpochMilliseconds,
  type ITimeProvider,
  type IUtcOnlyTimeProvider,
} from "@solidora/time";
import { adapter as dayjs } from "@solidora/time-adapter-dayjs";
import { adapter as luxon } from "@solidora/time-adapter-luxon";
import { adapter as moment } from "@solidora/time-adapter-moment";
import { adapter as momentTimezone } from "@solidora/time-adapter-moment-timezone";
import { adapter as native } from "@solidora/time-adapter-native";
import { adapter as temporal } from "@solidora/time-adapter-temporal";
import { test, type TestContext } from "vite-plus/test";
import { ISO_INPUTS, TIMESTAMP_INPUTS, TIMEZONE, keep } from "./fixtures.ts";

const READS = 100;

type Bench = TestContext["bench"];

async function benchUtc<TDate>(
  bench: Bench,
  library: string,
  provider: IUtcOnlyTimeProvider<TDate>,
): Promise<void> {
  await bench(`clock.utcNow (${library})`, () => {
    for (let i = 0; i < READS; i++) keep(provider.clock.utcNow());
  }).run();
  await bench(`converter.convertToUtc from an ISO string (${library})`, () => {
    for (const iso of ISO_INPUTS) keep(provider.converter.convertToUtc(iso));
  }).run();
}

async function benchLocal<TDate>(
  bench: Bench,
  library: string,
  provider: ITimeProvider<TDate>,
): Promise<void> {
  await bench(`clock.localNow (${library})`, () => {
    for (let i = 0; i < READS; i++) keep(provider.clock.localNow());
  }).run();
  await bench(`converter.convertToLocal from a timestamp (${library})`, () => {
    for (const timestamp of TIMESTAMP_INPUTS)
      keep(provider.converter.convertToLocal(timestamp as EpochMilliseconds));
  }).run();
}

test("core", async ({ bench }) => {
  const provider = createTimeProvider(native).asNative().create();
  await bench("clock.timestampNow", () => {
    for (let i = 0; i < READS; i++) keep(provider.clock.timestampNow());
  }).run();
  await bench("system provider: create and dispose", () => {
    createTimeProvider(native).asNative().create().dispose();
  }).run();
});

test("adapter-native", async ({ bench }) => {
  await benchUtc(bench, "native", createTimeProvider(native).asNative().create());
});

test("adapter-moment", async ({ bench }) => {
  await benchUtc(bench, "moment", createTimeProvider(moment).asNative().create());
});

test("adapter-dayjs", async ({ bench }) => {
  const provider = createTimeProvider(dayjs).asNative().withTimezone(TIMEZONE).create();
  await benchUtc(bench, "dayjs", provider);
  await benchLocal(bench, "dayjs", provider);
});

test("adapter-luxon", async ({ bench }) => {
  const provider = createTimeProvider(luxon).asNative().withTimezone(TIMEZONE).create();
  await benchUtc(bench, "luxon", provider);
  await benchLocal(bench, "luxon", provider);
});

test("adapter-moment-timezone", async ({ bench }) => {
  const provider = createTimeProvider(momentTimezone).asNative().withTimezone(TIMEZONE).create();
  await benchUtc(bench, "moment-timezone", provider);
  await benchLocal(bench, "moment-timezone", provider);
});

test("adapter-temporal", async ({ bench }) => {
  const provider = createTimeProvider(temporal).asNative().withTimezone(TIMEZONE).create();
  await benchUtc(bench, "temporal", provider);
  await benchLocal(bench, "temporal", provider);
});
