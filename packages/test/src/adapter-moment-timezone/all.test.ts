import { describe } from "vite-plus/test";
import { testAll } from "@time-provider/test-shared";
import { adapter as systemAdapter } from "@time-provider/adapter-moment-timezone";
import { adapter as deterministicAdapter } from "@time-provider/adapter-moment-timezone/deterministic";
import moment from "moment-timezone";

describe("adapter-moment-timezone", () => {
  testAll<moment.Moment>(systemAdapter, deterministicAdapter);
});
