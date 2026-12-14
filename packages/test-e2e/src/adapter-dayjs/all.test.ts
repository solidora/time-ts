import { describe } from "vite-plus/test";
import { adapter as systemAdapter } from "@solidora/time-adapter-dayjs";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-dayjs/deterministic";
import { E2eHelper } from "../e2e-helper.ts";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import timezone from "dayjs/plugin/timezone.js";

dayjs.extend(utc);
dayjs.extend(timezone);

describe("e2e adapter-dayjs", () => {
  E2eHelper.e2eTests(
    systemAdapter,
    deterministicAdapter,
    () => dayjs.utc().toISOString(),
    (time) => time.toISOString(),
    (time) => time.unix(),
  );
});
