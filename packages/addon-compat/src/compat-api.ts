import type { IAddonHost, IScheduledHandle } from "@solidora/time";
import type { ICompatApi, ICompatPerformance, IPerformanceEntry } from "./types.ts";

// A class: a getter in an object literal makes every runtime survive into the old generation.
class CompatPerformance<TDate> {
  readonly #host: IAddonHost<TDate>;
  constructor(host: IAddonHost<TDate>) {
    this.#host = host;
  }
  get timeOrigin(): ICompatPerformance["timeOrigin"] {
    return this.#host.clock.monotonicOrigin;
  }
}

const dispose = (handle: IScheduledHandle): void => handle.dispose();

/**
 * Creates {@link ICompatApi} on the host's clock, timings, timers and microtasks.
 * @param readsHostTimeline Whether the `performance` entry readers use the host's timeline.
 */
export function createCompatApi<TDate>(
  host: IAddonHost<TDate>,
  readsHostTimeline: boolean,
): ICompatApi<TDate> {
  // Deno before 2.4 gives npm packages a performance object without getEntries: the provider's
  // timings then list the marks and measures, which is all that host keeps there.
  const hostEntries = readsHostTimeline && typeof performance.getEntries === "function";
  const entries = (): readonly IPerformanceEntry[] =>
    hostEntries
      ? (performance.getEntries() as unknown as IPerformanceEntry[])
      : host.timings.entries();
  // Resolved once: every call goes through them.
  const { timers, microtasks } = host;
  return {
    setTimeout: (callback, millisecondsDelay, ...args) =>
      timers.once({ milliseconds: millisecondsDelay ?? 0 }, () => callback(...args)),
    clearTimeout: dispose,
    setInterval: (callback, millisecondsDelay, ...args) =>
      timers.every({ milliseconds: millisecondsDelay ?? 0 }, () => callback(...args)),
    clearInterval: dispose,
    queueMicrotask: (callback) => microtasks.queue(callback),
    performance: Object.assign(new CompatPerformance(host), {
      now: () => host.clock.monotonicNow(),
      getEntries: entries,
      getEntriesByName: (name, entryType) =>
        entries().filter(
          (entry) =>
            entry.name === name && (entryType === undefined || entry.entryType === entryType),
        ),
      getEntriesByType: (entryType) => entries().filter((entry) => entry.entryType === entryType),
      mark: (name, options) => host.timings.mark(name, options),
      measure: (name, startMarkOrOptions, endMark) =>
        host.timings.measure(
          name,
          typeof startMarkOrOptions === "object"
            ? startMarkOrOptions
            : { start: startMarkOrOptions, end: endMark },
        ),
      clearMarks: (name) => host.timings.clear({ kind: "mark", name }),
      clearMeasures: (name) => host.timings.clear({ kind: "measure", name }),
    } satisfies Omit<ICompatPerformance, "timeOrigin">),
  };
}

interface IAliasSources {
  readonly scheduler?: {
    readonly idle?: { readonly request?: unknown };
    readonly animation?: { readonly scheduleFrame?: unknown };
  };
}

const idleAliases = (idle?: { readonly request?: unknown }): object =>
  idle?.request === undefined
    ? {}
    : { requestIdleCallback: idle.request, cancelIdleCallback: dispose };

const animationFrameAliases = (animation?: { readonly scheduleFrame?: unknown }): object =>
  animation?.scheduleFrame === undefined
    ? {}
    : { requestAnimationFrame: animation.scheduleFrame, cancelAnimationFrame: dispose };

/** The native-shaped aliases of the idle and animation-frame addons the provider has. */
export function compatAliases(provider: object): object | undefined {
  const { idle, animation } = (provider as IAliasSources).scheduler ?? {};
  const compat = { ...idleAliases(idle), ...animationFrameAliases(animation) };
  return Object.keys(compat).length > 0 ? { compat } : undefined;
}
