import { describe } from "vite-plus/test";
import { adapter as systemAdapter } from "@solidora/time-adapter-luxon";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-luxon/deterministic";
import { E2eHelper } from "../e2e-helper.ts";
import { DateTime } from "luxon";

describe("e2e luxon", () => {
  E2eHelper.e2eTests(
    systemAdapter,
    deterministicAdapter,
    () => DateTime.utc().toString(),
    (time) => time.toString(),
    (time) => time.toMillis(),
  );
});
