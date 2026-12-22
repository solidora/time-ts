interface IArrangeTimes {
  withFixedTime(time: number): unknown;
  withTimeSequence(times: readonly number[], options: { whenExhausted: "repeatLast" }): unknown;
}

interface IArrangedBuilder<TProvider> {
  asArranged(arrange: (arrange: IArrangeTimes) => never): { create(): TProvider };
}

/**
 * Creates an arranged provider: fixed at the epoch without `times`, else a sequence of `times`
 * that keeps its last one.
 */
export function createArranged<TProvider>(
  builder: IArrangedBuilder<TProvider>,
  times?: readonly number[],
): TProvider {
  return builder
    .asArranged(
      (arrange) =>
        (times
          ? arrange.withTimeSequence(times, { whenExhausted: "repeatLast" })
          : arrange.withFixedTime(0)) as never,
    )
    .create();
}
