import type {
  ITimingEntry,
  ITimingMark,
  ITimingMarkOptions,
  ITimingMeasure,
  ITimingMeasureOptions,
  ITimings,
  ITimingsFilter,
  TimingKind,
} from "../types/types.ts";
import { assertMeasureOptions } from "./timings-helpers.ts";

function isTimingEntry(entry: PerformanceEntry): boolean {
  return entry.entryType === "mark" || entry.entryType === "measure";
}

function shouldClearMarks(filter?: ITimingsFilter): boolean {
  return filter?.kind !== "measure";
}

/** The host's own lookup for one kind, which returns it in timeline order. */
function entriesOfKind(kind: TimingKind, name: string | undefined): PerformanceEntry[] {
  return name === undefined
    ? performance.getEntriesByType(kind)
    : performance.getEntriesByName(name, kind);
}

/** Merges two lists already in timeline order into one, marks first on equal start times. */
function mergeByStartTime(
  marks: readonly PerformanceEntry[],
  measures: readonly PerformanceEntry[],
): PerformanceEntry[] {
  const merged: PerformanceEntry[] = [];
  let m = 0;
  for (const measure of measures) {
    while (m < marks.length && marks[m]!.startTime <= measure.startTime) {
      merged.push(marks[m++]!);
    }
    merged.push(measure);
  }
  return merged.concat(marks.slice(m));
}

/** Marks and measures on the host performance timeline. */
export class SystemTimings implements ITimings {
  /*
   * Deno before 2.4 hands npm packages a Node-compatible performance object without getEntries
   * and clearMeasures. Looked up once: each lookup goes through the host's global getter.
   */
  readonly #hasGetEntries = typeof performance.getEntries === "function";
  readonly #hasClearMeasures = typeof performance.clearMeasures === "function";

  /*
   * A kind or a name goes straight to the host's own lookup, which already returns timeline
   * order: no copy, no sort.
   */
  entries = (filter?: ITimingsFilter): readonly ITimingEntry[] =>
    (filter?.kind === undefined
      ? this.#entriesOfAnyKind(filter?.name)
      : entriesOfKind(filter.kind, filter.name)) as unknown as ITimingEntry[];

  clear = (filter?: ITimingsFilter): void => {
    const name = filter?.name;
    if (shouldClearMarks(filter)) {
      performance.clearMarks(name);
    }
    if (this.#shouldClearMeasures(filter)) {
      performance.clearMeasures(name);
    }
  };

  #shouldClearMeasures(filter?: ITimingsFilter): boolean {
    return this.#hasClearMeasures && filter?.kind !== "mark";
  }

  #entriesOfAnyKind(name: string | undefined): PerformanceEntry[] {
    return name === undefined
      ? this.#timeline()
      : performance.getEntriesByName(name).filter(isTimingEntry);
  }

  #timeline(): PerformanceEntry[] {
    return this.#hasGetEntries
      ? performance.getEntries().filter(isTimingEntry)
      : mergeByStartTime(
          performance.getEntriesByType("mark"),
          performance.getEntriesByType("measure"),
        );
  }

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
