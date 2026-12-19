/**
 * Code that only receives a provider: it names the interfaces it needs and knows nothing of the
 * builder or of the order the addons were used in.
 */
import type { IUtcOnlyDeterministicTimeProvider } from "@solidora/time/deterministic";
import type { IAnimationFrameApi } from "@solidora/time-addon-animation-frame/deterministic";
import type {
  WithCompatAnimationFrameAliases,
  WithCompatApi,
  WithCompatIdleAliases,
} from "@solidora/time-addon-compat/deterministic";
import type { IIdleApi, WithIdleApi } from "@solidora/time-addon-idle/deterministic";

/** Needs the idle addon, compat and the idle aliases. */
type IdleConsumerProvider = IUtcOnlyDeterministicTimeProvider<Date> &
  WithIdleApi &
  WithCompatApi<Date> &
  WithCompatIdleAliases<IIdleApi["request"]>;

/** Runs one idle callback through the native-shaped alias, and returns how many ran. */
export function runIdleThroughCompat(provider: IdleConsumerProvider): number {
  let ran = 0;
  provider.compat.requestIdleCallback(() => ran++);
  provider.scheduler.idle.drain();
  return ran;
}

/** Needs compat and the animation-frame aliases. */
type FrameConsumerProvider = IUtcOnlyDeterministicTimeProvider<Date> &
  WithCompatApi<Date> &
  WithCompatAnimationFrameAliases<IAnimationFrameApi<Date>["scheduleFrame"]>;

/** Schedules a frame through the native-shaped alias, then cancels it. */
export function cancelFrameThroughCompat(provider: FrameConsumerProvider): void {
  provider.compat.cancelAnimationFrame(provider.compat.requestAnimationFrame(() => {}));
}
