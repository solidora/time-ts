import { adapter as systemAdapter } from "@solidora/time-adapter-native";
import { adapter as deterministicAdapter } from "@solidora/time-adapter-native/deterministic";
import { runScenario } from "./scenario.ts";

runScenario(systemAdapter, deterministicAdapter, {
  utcOnly: true,
  isoString: () => new Date().toISOString(),
  toMs: (time) => time.getTime(),
});
