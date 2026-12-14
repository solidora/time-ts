import { describe, expect, test } from "vite-plus/test";
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter } from "@solidora/time-adapter-native/deterministic";
import { addon as addonAnimationFrame } from "@solidora/time-addon-animation-frame/deterministic";
import { addon as addonCron } from "@solidora/time-addon-cron/deterministic";
import { addon as addonCompat } from "@solidora/time-addon-compat/deterministic";
import { addon as addonEta } from "@solidora/time-addon-eta/deterministic";
import { addon as addonIdle } from "@solidora/time-addon-idle/deterministic";

//other e2e tests (using e2e-helper) will be loaded by the test runner
//this file is just a quick test playground, and avoid carying an empty file
//tests here are not loaded by the test runner (because of the missing test.ts extension)

describe("e2e", () => {
  describe("general", () => {
    test("basic assertion", async () => {
      using tp = createTimeProvider
        .for(adapter)
        .use(addonCompat)
        .use(addonAnimationFrame)
        .withHostFramesRate(42)
        .use(addonIdle)
        .use(addonCron)
        .use(addonEta)
        .asManual()
        .create();

      expect(tp.clock.utcNow()).not.toBeDefined();
    });
  });
});
