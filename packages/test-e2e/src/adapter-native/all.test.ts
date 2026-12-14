import { describe } from "vite-plus/test";
import { adapter as systemAdapter } from "@solidora/time-adapter-native";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-native/deterministic";
import { E2eHelper } from "../e2e-helper.ts";

describe("e2e native", () => {
  E2eHelper.e2eUtcOnlyTests(
    systemAdapter,
    deterministicAdapter,
    () => new Date().toISOString(),
    (time) => time.toISOString(),
    (time) => time.getTime(),
  );
});
