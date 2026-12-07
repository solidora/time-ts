import { describe } from "vite-plus/test";
import { adapter as systemAdapter } from "../../../adapter-moment/dist/index.mjs";
import { adapter as deterministicAdapter } from "../../../adapter-moment/dist/deterministic.mjs";
import { E2eHelper } from "../e2e-helper.ts";
import moment from "moment";

describe("e2e moment", () => {
  E2eHelper.e2eUtcOnlyTests(
    systemAdapter,
    deterministicAdapter,
    () => moment.utc().toISOString(),
    (time) => time.toISOString(),
    (time) => time.milliseconds(),
  );
});
