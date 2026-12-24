import type { ITimeProvider } from "@solidora/time";

// Your application code: it receives a provider and never knows which mode is behind it.
// Runs the operation until it succeeds, waiting 1 second, then 2, then 3...
export function retry(time: ITimeProvider<Temporal.ZonedDateTime>, operation: () => boolean): void {
  let attempt = 0;

  time.scheduler.timers.recurring(() => {
    attempt++;
    const succeeded = operation();
    const result = succeeded ? "succeeded" : "failed";
    console.log(`attempt ${attempt} ${result} at`, time.clock.localNow().toString());

    return succeeded ? false : { seconds: attempt };
  });
}
