import { adapter } from "@solidora/time-adapter-native";
import { runScenario } from "./scenario.ts";

runScenario(adapter, {
  utcOnly: true,
  isoString: () => new Date().toISOString(),
  toMs: (time) => time.getTime(),
});
