import { describe, expect, test } from "vite-plus/test";
import { addon } from "../src/deterministic.ts";
import { addon as nativeAddon } from "../src/index.ts";

describe("cron addon (deterministic)", () => {
  // Cron only needs the host's clock and timers: native.test.ts covers the one addon.
  test("is the native entry's addon", () => {
    expect(addon).toBe(nativeAddon);
  });
});
