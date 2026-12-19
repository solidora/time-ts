import { describe } from "vite-plus/test";
import { testAll } from "@solidora/time-test-shared";
import { adapter } from "@solidora/time-adapter-moment-timezone";
import moment from "moment-timezone";

describe("adapter-moment-timezone", () => {
  testAll<moment.Moment>(adapter);
});
