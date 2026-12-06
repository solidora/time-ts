import { describe } from "vite-plus/test";
import { testAll } from "@solidora/time-test-shared";
import { adapter as systemAdapter } from "@solidora/time-adapter-moment-timezone";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-moment-timezone/deterministic";
import moment from "moment-timezone";

describe("adapter-moment-timezone", () => {
  testAll<moment.Moment>(systemAdapter, deterministicAdapter);
});
