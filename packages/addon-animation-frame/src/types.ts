import type { IScheduledHandle, MonotonicMilliseconds } from "@solidora/time";

/** Receives the frame time, on the `clock.monotonicNow()` timeline. */
export type AnimationFrameCallback = (time: MonotonicMilliseconds) => void;

/** Adds `scheduler.animation`. */
export type WithAnimationFrameApi<TDate> = {
  scheduler: {
    /** Schedules work before the next frame. */
    animation: IAnimationFrameScheduler<TDate>;
  };
};

/** Animation-frame API exposed by the addon. */
// Kept generic over TDate for symmetry with WithAnimationFrameApi<TDate>, even though no member
// here happens to reference it.
// oxlint-disable-next-line no-unused-vars
export interface IAnimationFrameScheduler<TDate> {
  /** Schedules `callback` once before the next frame. */
  scheduleFrame(callback: AnimationFrameCallback): IScheduledHandle;
}

/** Adds `scheduler.animation` for deterministic time providers. */
export type WithDeterministicAnimationFrameApi<TDate> = WithAnimationFrameApi<TDate> & {
  scheduler: {
    animation: IDeterministicAnimationFrameScheduler<TDate>;
  };
};

/** {@link IAnimationFrameScheduler} for deterministic time providers. */
export interface IDeterministicAnimationFrameScheduler<
  TDate,
> extends IAnimationFrameScheduler<TDate> {
  /** Number of pending frame callbacks. */
  readonly pendingCount: number;
}
