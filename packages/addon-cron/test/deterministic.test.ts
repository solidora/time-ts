import { describe, expect, test } from "vite-plus/test";
import { addon } from "../src/deterministic.ts";
import { addon as systemAddon } from "../src/index.ts";

describe("cron addon (deterministic)", () => {
  // Cron only needs the host's clock and timers: system.test.ts covers the one addon.
  test("is the system entry's addon", () => {
    expect(addon).toBe(systemAddon);
  });
});
