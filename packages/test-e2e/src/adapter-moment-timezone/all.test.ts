import { describe } from "vite-plus/test";
import { adapter as systemAdapter } from "../../../adapter-moment-timezone/dist/index.mjs";
import { adapter as deterministicAdapter } from "../../../adapter-moment-timezone/dist/deterministic.mjs";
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
