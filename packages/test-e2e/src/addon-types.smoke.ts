/**
 * The compat aliases are typed exactly, whatever the `use()` order: these lines type-check (also
 * on the README minimum TypeScript) only if they are, and the run checks they exist.
 */
import { adapter } from "@solidora/time-adapter-native";
import { createTimeProvider } from "@solidora/time/deterministic";
import { addon as animationFrame } from "@solidora/time-addon-animation-frame/deterministic";
import { addon as compat } from "@solidora/time-addon-compat/deterministic";
import { addon as idle } from "@solidora/time-addon-idle/deterministic";
import { cancelFrameThroughCompat, runIdleThroughCompat } from "./addon-types/consumer.ts";

function check(condition: boolean, message: string): void {
  if (!condition) throw new Error(`addon types check failed: ${message}`);
}

const compatFirst = createTimeProvider(adapter).use(compat()).use(idle()).asManual().create();
const compatLast = createTimeProvider(adapter)
  .use(idle())
  .use(compat())
  .asArranged((arrange) => arrange.withFixedTime(0))
  .create();
check(runIdleThroughCompat(compatFirst) === 1, "compat before idle has the idle aliases");
check(runIdleThroughCompat(compatLast) === 1, "compat after idle has the idle aliases");

const frames = createTimeProvider(adapter)
  .use(animationFrame({ hostFramesRate: 30 }))
  .use(compat())
  .asManual()
  .create();
cancelFrameThroughCompat(frames);

const compatOnly = createTimeProvider(adapter).use(compat()).asManual().create();
// @ts-expect-error - without the idle addon, there are no idle aliases.
check(compatOnly.compat.requestIdleCallback === undefined, "compat alone has no idle aliases");
runIdleThroughCompatIfTyped();

const idleOnly = createTimeProvider(adapter).use(idle()).asManual().create();
// @ts-expect-error - without the compat addon, there is no compat.
check(idleOnly.compat === undefined, "idle alone has no compat");

/** Pins that passing a provider without idle to the idle consumer doesn't compile. */
function runIdleThroughCompatIfTyped(): void {
  // @ts-expect-error - no idle addon, so not an IdleConsumerProvider.
  const rejected: Parameters<typeof runIdleThroughCompat>[0] = compatOnly;
  check((rejected as object) === compatOnly, "same object");
}
