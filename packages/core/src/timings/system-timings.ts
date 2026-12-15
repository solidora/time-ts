import type {
  ITimingEntry,
  ITimingMark,
  ITimingMarkOptions,
  ITimingMeasure,
  ITimingMeasureOptions,
  ITimings,
  ITimingsFilter,
} from "../types/types.ts";
import { assertMeasureOptions, matchesTimingsFilter } from "./timings-helpers.ts";

function shouldClearMarks(filter?: ITimingsFilter): boolean {
  return filter?.kind !== "measure";
}

function shouldClearMeasures(filter?: ITimingsFilter): boolean {
  // Deno before 2.4 hands npm packages a performance object without clearMeasures (nor
  // getEntries): its measures cannot be cleared there.
  return filter?.kind !== "mark" && typeof performance.clearMeasures === "function";
}

/** Marks and measures on the host performance timeline. */
export class SystemTimings implements ITimings {
  /*
   * getEntriesByType rather than getEntries: Deno before 2.4 gives npm packages a Node-compatible
   * performance object without getEntries. Merged back into timeline order, as getEntries returns.
   */
  entries = (filter?: ITimingsFilter): readonly ITimingEntry[] =>
    (
      [
        ...performance.getEntriesByType("mark"),
        ...performance.getEntriesByType("measure"),
      ] as unknown as ITimingEntry[]
    )
      .sort((a, b) => a.startTime - b.startTime)
      .filter((entry) => matchesTimingsFilter(entry, filter));

  clear = (filter?: ITimingsFilter): void => {
    if (shouldClearMarks(filter)) {
      performance.clearMarks(filter?.name);
    }
    if (shouldClearMeasures(filter)) {
      performance.clearMeasures(filter?.name);
    }
  };

  mark = (name: string, options?: ITimingMarkOptions): ITimingMark =>
    performance.mark(name, options) as unknown as ITimingMark;

  measure = (name: string, options?: ITimingMeasureOptions): ITimingMeasure => {
    assertMeasureOptions(options);
    /*
     * A browser throws when options carry neither start nor end, Node does not: an explicit start
     * at the origin, which is what both default to, keeps every host on the same behaviour.
     */
    return performance.measure(name, {
      ...options,
      start: options?.start ?? (options?.duration === undefined ? 0 : undefined),
    }) as unknown as ITimingMeasure;
  };
}
