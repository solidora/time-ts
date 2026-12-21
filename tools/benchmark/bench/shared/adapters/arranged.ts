interface IArrangeTimes {
  withFixedTime(time: number): unknown;
  withTimeSequence(times: readonly number[], options: { whenExhausted: "repeatLast" }): unknown;
}

interface IArrangedBuilder<TProvider> {
  asArranged(arrange: (arrange: IArrangeTimes) => never): { create(): TProvider };
}

interface ILegacySequentialBuilder<TProvider> {
  withSequentialTime(time: number): ILegacySequentialBuilder<TProvider>;
  create(): TProvider;
}

interface ILegacyBuilder<TProvider> {
  asFixed(): { create(): TProvider };
  asSequential(): ILegacySequentialBuilder<TProvider>;
}

/**
 * Creates an arranged provider: fixed at the epoch without `times`, else a sequence of `times`
 * that keeps its last one. The gate's baseline build can predate `asArranged()`, so this falls
 * back to the `asFixed()`/`asSequential()` it replaced; drop the fallback once the newest
 * BENCHMARK.md entry has `asArranged()`.
 */
export function createArranged<TProvider>(
  builder: IArrangedBuilder<TProvider>,
  times?: readonly number[],
): TProvider {
  if (!("asArranged" in builder)) {
    const legacy = builder as unknown as ILegacyBuilder<TProvider>;
    if (!times) return legacy.asFixed().create();
    let sequential = legacy.asSequential();
    for (const time of times) sequential = sequential.withSequentialTime(time);
    return sequential.create();
  }
  return builder
    .asArranged(
      (arrange) =>
        (times
          ? arrange.withTimeSequence(times, { whenExhausted: "repeatLast" })
          : arrange.withFixedTime(0)) as never,
    )
    .create();
}

/**
 * Starts a deterministic builder for `adapter`. The gate's baseline build can predate
 * `createTimeProvider(adapter)`, when the entry was an object with `.for(adapter)`; drop the
 * fallback once the newest BENCHMARK.md entry has the call form.
 */
export function builderFor<TAdapter, TBuilder>(
  entry: (adapter: TAdapter) => TBuilder,
  adapter: TAdapter,
): TBuilder {
  const legacy = (entry as unknown as { for?: (adapter: TAdapter) => TBuilder }).for;
  return legacy ? legacy.call(entry, adapter) : entry(adapter);
}

/**
 * The addon `factory` creates, for `entry`'s builders. The gate's baseline build can predate
 * `use(addon())`, when `use()` called the factory itself; drop the fallback with the one of
 * {@link builderFor}.
 */
export function addonFor<TAddon>(entry: object, factory: () => TAddon): TAddon {
  return "for" in entry ? (factory as unknown as TAddon) : factory();
}
