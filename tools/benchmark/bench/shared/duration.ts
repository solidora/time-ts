import { createTimeProvider } from "@solidora/time";
import { adapter } from "@solidora/time-adapter-native";

/** Prints how long the process ran when it exits, measured with @solidora/time's own timings. */
export function logDurationOnExit(script: string): void {
  const timeProvider = createTimeProvider(adapter).asNative().create();
  process.on("exit", () => {
    const seconds = Math.round(timeProvider.timings.measure(script).duration / 1000);
    const minutes = Math.floor(seconds / 60);
    console.log(`\n${script} took ${minutes > 0 ? `${minutes} min ` : ""}${seconds % 60} s`);
  });
}
