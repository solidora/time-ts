import { describe } from "vite-plus/test";
import { adapter as systemAdapter } from "@solidora/time-adapter-moment-timezone";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-moment-timezone/deterministic";
import { E2eHelper } from "../e2e-helper.ts";
import moment from "moment-timezone";

describe("e2e moment-timezone", () => {
  E2eHelper.e2eTests(
    systemAdapter,
    deterministicAdapter,
    () => moment.utc().toISOString(),
    (time) => time.toISOString(),
    (time) => time.milliseconds(),
  );
});
