import { describe } from "vite-plus/test";
import { adapter as systemAdapter } from "../../../adapter-luxon/dist/index.mjs";
import { adapter as deterministicAdapter } from "../../../adapter-luxon/dist/deterministic.mjs";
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
