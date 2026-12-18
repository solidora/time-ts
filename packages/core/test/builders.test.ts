import { describe, expect, test } from "vite-plus/test";
import {
  createTimeProvider,
  type IAddon,
  type IAddonBuilder,
  type ISystemAddon,
  type ISystemAdapter,
  type IUtcOnlySystemAdapter,
} from "@solidora/time";
import {
  createTimeProvider as createDeterministicTimeProvider,
  type IDeterministicAdapter,
  type IDeterministicPluggedRuntimeBuilder,
  type IDeterministicAddon,
} from "@solidora/time/deterministic";

function fakeSystemAdapter(): IUtcOnlySystemAdapter<unknown> {
  return {
    supportsLocalTime: false,
    createSystemRuntime: () =>
      ({}) as ReturnType<IUtcOnlySystemAdapter<unknown>["createSystemRuntime"]>,
  };
}

function fakeTimezoneCapturingSystemAdapter(): {
  adapter: ISystemAdapter<unknown>;
  getLastTimezone: () => string | undefined;
} {
  let lastTimezone: string | undefined;
  const adapter: ISystemAdapter<unknown> = {
    supportsLocalTime: true,
    createSystemRuntime: (timezone) => {
      lastTimezone = timezone;
      return {} as ReturnType<ISystemAdapter<unknown>["createSystemRuntime"]>;
    },
  };
  return { adapter, getLastTimezone: () => lastTimezone };
}

function fakeTimezoneCapturingDeterministicAdapter(): {
  adapter: IDeterministicAdapter<unknown>;
  getLastTimezone: () => string | undefined;
} {
  let lastTimezone: string | undefined;
  type Adapter = IDeterministicAdapter<unknown>;
  const adapter: Adapter = {
    supportsLocalTime: true,
    createManualRuntime: (timezone) => {
      lastTimezone = timezone;
      return {} as ReturnType<Adapter["createManualRuntime"]>;
    },
    createFixedRuntime: (timezone) => {
      lastTimezone = timezone;
      return {} as ReturnType<Adapter["createFixedRuntime"]>;
    },
    createSequentialRuntime: (timezone) => {
      lastTimezone = timezone;
      return {} as ReturnType<Adapter["createSequentialRuntime"]>;
    },
  };
  return { adapter, getLastTimezone: () => lastTimezone };
}

function fakeSequentialTimesCapturingDeterministicAdapter(): {
  adapter: IDeterministicAdapter<unknown>;
  getLastSequentialTimes: () => readonly unknown[] | undefined;
} {
  let lastSequentialTimes: readonly unknown[] | undefined;
  type Adapter = IDeterministicAdapter<unknown>;
  const adapter: Adapter = {
    supportsLocalTime: true,
    createManualRuntime: () => ({}) as ReturnType<Adapter["createManualRuntime"]>,
    createFixedRuntime: () => ({}) as ReturnType<Adapter["createFixedRuntime"]>,
    createSequentialRuntime: (_timezone, sequentialTimes) => {
      lastSequentialTimes = sequentialTimes;
      return {} as ReturnType<Adapter["createSequentialRuntime"]>;
    },
  };
  return { adapter, getLastSequentialTimes: () => lastSequentialTimes };
}

function fakeDeterministicAdapter(): IDeterministicAdapter<unknown> {
  type Adapter = IDeterministicAdapter<unknown>;
  return {
    supportsLocalTime: true,
    createManualRuntime: () => ({}) as ReturnType<Adapter["createManualRuntime"]>,
    createFixedRuntime: () => ({}) as ReturnType<Adapter["createFixedRuntime"]>,
    createSequentialRuntime: () => ({}) as ReturnType<Adapter["createSequentialRuntime"]>,
  };
}

/**
 * A minimal addon-builder factory: `.use()` calls it once to obtain the addon-builder, whose
 * `create()` then returns a fresh addon each time it's called. Records how many addon-builders
 * were built, and how many times `applyToRuntime` ran across every addon `create()` produced.
 */
function fakeAddonBuilder<
  TAddon extends IAddon<unknown> = ISystemAddon<unknown> & IDeterministicAddon<unknown>,
>(): {
  factory: () => IAddonBuilder<TAddon>;
  calls: { create: number; applyToRuntime: number };
} {
  const calls = { create: 0, applyToRuntime: 0 };
  const factory = () =>
    ({
      create: () => {
        calls.create++;
        return {
          applyToRuntime: (_runtime: unknown) => {
            calls.applyToRuntime++;
          },
        } as unknown as TAddon;
      },
    }) satisfies IAddonBuilder<TAddon>;
  return { factory, calls };
}

/** An addon-builder factory whose builder's own extra property collides with an existing builder member. */
function fakeCollidingAddonBuilder(
  collidingName: string,
): () => IAddonBuilder<ISystemAddon<unknown> & IDeterministicAddon<unknown>> {
  return () =>
    ({
      create: () =>
        ({ applyToRuntime: (runtime: unknown) => runtime }) as unknown as ISystemAddon<unknown> &
          IDeterministicAddon<unknown>,
      [collidingName]: () => undefined,
    }) as unknown as IAddonBuilder<ISystemAddon<unknown> & IDeterministicAddon<unknown>>;
}

interface IWithBuilderExtra {
  withExtra(): string;
}

/** An addon-builder factory whose builder also extends the runtime-builder chain with a non-colliding extra method. */
function fakeAddonBuilderWithBuilderExtra(): IAddonBuilder<
  ISystemAddon<unknown> & IDeterministicAddon<unknown>
> &
  IWithBuilderExtra {
  return {
    create: () =>
      ({ applyToRuntime: (runtime: unknown) => runtime }) as unknown as ISystemAddon<unknown> &
        IDeterministicAddon<unknown>,
    withExtra: () => "extra-value",
  };
}

describe("RuntimeBuilder", () => {
  describe("for", () => {
    test.each([undefined, null])("throws a descriptive error for %s adapter", (undefinedValue) => {
      expect(() => {
        createTimeProvider.for(undefinedValue as unknown as IUtcOnlySystemAdapter<unknown>);
      }).toThrow("The given adapter is not defined");
    });

    test("uses the given timezone by default, not the host's", () => {
      const { adapter, getLastTimezone } = fakeTimezoneCapturingSystemAdapter();
      createTimeProvider.for(adapter).create();
      expect(getLastTimezone()).toBe("Etc/UTC");
    });
  });
});

describe("SystemPluggedRuntimeBuilder", () => {
  describe("use", () => {
    test("does not build the addon yet - create() is deferred to the runtime-builder's own create()", () => {
      const { factory, calls } = fakeAddonBuilder();
      createTimeProvider.for(fakeSystemAdapter()).use(factory);
      expect(calls.create).toBe(0);
    });

    test("returns the builder, for chaining", () => {
      const builder = createTimeProvider.for(fakeSystemAdapter());
      expect(builder.use(fakeAddonBuilder().factory)).toBe(builder);
    });

    test("throws instead of silently shadowing an existing builder method", () => {
      const builder = createTimeProvider.for(fakeSystemAdapter());
      expect(() => builder.use(fakeCollidingAddonBuilder("withTimezone"))).toThrow(/collides/);
    });

    test("composes with a second, different addon-builder - not a false collision on create", () => {
      const builder = createTimeProvider.for(fakeSystemAdapter());
      expect(() =>
        builder.use(fakeAddonBuilder().factory).use(fakeAddonBuilder().factory),
      ).not.toThrow();
    });

    test("using the same addon-builder factory a second time doesn't falsely collide either", () => {
      const builder = createTimeProvider.for(fakeSystemAdapter());
      const { factory } = fakeAddonBuilder();
      expect(() => builder.use(factory).use(factory)).not.toThrow();
    });

    test("splices an addon-builder's own extra builder-chain method onto the builder", () => {
      // An addon-builder's *own* extra chain methods - like this fake's `withExtra`, or the
      // animation-frame addon's `withHostFramesRate` - are spliced onto the runtime builder at
      // runtime, and `.use()` infers them from the factory's return type so they land on its
      // type too. No cast here: that this line compiles is half of what the test asserts.
      const builder = createTimeProvider
        .for(fakeSystemAdapter())
        .use(fakeAddonBuilderWithBuilderExtra);
      expect(builder.withExtra()).toBe("extra-value");
    });

    test("doesn't surface a builder extra on a chain that never used that addon", () => {
      // Type-only regression check (enforced by `vp check`'s typecheck): an extra bound to one
      // addon-builder must not leak onto a chain composed with a different one, where calling it
      // would throw. `withExtra` was previously declared by module augmentation, which is
      // program-global and put it on every builder in the program.
      const builder = createTimeProvider.for(fakeSystemAdapter()).use(fakeAddonBuilder().factory);
      // @ts-expect-error - withExtra belongs to fakeAddonBuilderWithBuilderExtra, not this chain.
      expect(() => builder.withExtra()).toThrow();
    });
  });

  describe("create", () => {
    test("builds and applies every used addon to the created runtime", () => {
      const { factory, calls } = fakeAddonBuilder();
      createTimeProvider.for(fakeSystemAdapter()).use(factory).create();
      expect(calls.create).toBe(1);
      expect(calls.applyToRuntime).toBe(1);
    });

    test("never builds an addon that was never used", () => {
      const { calls } = fakeAddonBuilder();
      createTimeProvider.for(fakeSystemAdapter()).create();
      expect(calls.create).toBe(0);
    });

    test("applies every used addon when two different addon-builders are composed", () => {
      const { factory: factoryA, calls: callsA } = fakeAddonBuilder();
      const { factory: factoryB, calls: callsB } = fakeAddonBuilder();
      createTimeProvider.for(fakeSystemAdapter()).use(factoryA).use(factoryB).create();
      expect(callsA.applyToRuntime).toBe(1);
      expect(callsB.applyToRuntime).toBe(1);
    });

    test("the composed provider's type excludes addon-only lifecycle members", () => {
      // Type-only regression check (enforced by `vp check`'s typecheck, not this test's runtime
      // assertions): PublicAddonSurface must strip .runtime/.applyToRuntime - added via
      // IWithRuntime, not IAddon itself - along with .dispose/.isDisposed, or they leak onto
      // every composed time provider's public type.
      const provider = createTimeProvider
        .for(fakeSystemAdapter())
        .use(fakeAddonBuilder().factory)
        .create();
      // @ts-expect-error - .runtime is addon-only; it must not be part of the composed type.
      const runtime = provider.runtime;
      // @ts-expect-error - .applyToRuntime is addon-only; it must not be part of the composed type.
      const applyToRuntime = provider.applyToRuntime;
      expect(runtime).toBe(undefined);
      expect(applyToRuntime).toBe(undefined);
    });
  });
});

describe("DeterministicRuntimeBuilder", () => {
  describe("for", () => {
    test("uses the given timezone by default, not the host's", () => {
      const { adapter, getLastTimezone } = fakeTimezoneCapturingDeterministicAdapter();
      createDeterministicTimeProvider.for(adapter).asArranged().create();
      expect(getLastTimezone()).toBe("Etc/UTC");
    });
  });
});

describe("DeterministicPluggedRuntimeBuilder", () => {
  describe("asManual().withMoveUntilTimersLimit", () => {
    test("accepts the smallest limit, 1", () => {
      const builder = createDeterministicTimeProvider.for(fakeDeterministicAdapter()).asManual();
      expect(() => builder.withMoveUntilTimersLimit(1)).not.toThrow();
    });
  });

  describe("asArranged().withTimeSequence()", () => {
    test("keeps the times as they were declared", () => {
      const { adapter, getLastSequentialTimes } =
        fakeSequentialTimesCapturingDeterministicAdapter();
      const times: (number | { time: number; as: "sleep" })[] = [0, { time: 10, as: "sleep" }];
      const builder = createDeterministicTimeProvider.for(adapter).asArranged();
      builder.withTimeSequence(times, { whenExhausted: "cycle" });
      times.push(20);
      builder.create();
      expect(getLastSequentialTimes()).toEqual([{ time: 0 }, { time: 10, as: "sleep" }]);
    });

    test("treats a class instance as a time, not as a step", () => {
      const { adapter, getLastSequentialTimes } =
        fakeSequentialTimesCapturingDeterministicAdapter();
      const date = new Date(0);
      createDeterministicTimeProvider.for(adapter).asArranged().withTimeSequence([date]).create();
      expect(getLastSequentialTimes()).toEqual([{ time: date }]);
    });

    test("the last of withFixedTime() and withTimeSequence() wins", () => {
      const { adapter, getLastSequentialTimes } =
        fakeSequentialTimesCapturingDeterministicAdapter();
      createDeterministicTimeProvider
        .for(adapter)
        .asArranged()
        .withTimeSequence([5])
        .withFixedTime(0)
        .create();
      expect(getLastSequentialTimes()).toBe(undefined);
      createDeterministicTimeProvider
        .for(adapter)
        .asArranged()
        .withFixedTime(0)
        .withTimeSequence([5])
        .create();
      expect(getLastSequentialTimes()).toEqual([{ time: 5 }]);
    });
  });

  describe("use", () => {
    test("does not build the addon yet - create() is deferred to the strategy builder's own create()", () => {
      const { factory, calls } = fakeAddonBuilder();
      createDeterministicTimeProvider.for(fakeDeterministicAdapter()).use(factory);
      expect(calls.create).toBe(0);
    });

    test("returns the builder, for chaining", () => {
      const builder = createDeterministicTimeProvider.for(fakeDeterministicAdapter());
      expect(builder.use(fakeAddonBuilder().factory)).toBe(builder);
    });

    test("throws instead of silently shadowing an existing builder method", () => {
      const builder = createDeterministicTimeProvider.for(fakeDeterministicAdapter());
      expect(() => builder.use(fakeCollidingAddonBuilder("asManual"))).toThrow(/collides/);
    });

    test("composes with a second, different addon-builder - not a false collision on create", () => {
      const builder = createDeterministicTimeProvider.for(fakeDeterministicAdapter());
      expect(() =>
        builder.use(fakeAddonBuilder().factory).use(fakeAddonBuilder().factory),
      ).not.toThrow();
    });

    test("using the same addon-builder factory a second time doesn't falsely collide either", () => {
      const builder = createDeterministicTimeProvider.for(fakeDeterministicAdapter());
      const { factory } = fakeAddonBuilder();
      expect(() => builder.use(factory).use(factory)).not.toThrow();
    });

    test("splices an addon-builder's own extra builder-chain method onto the builder", () => {
      const builder = createDeterministicTimeProvider
        .for(fakeDeterministicAdapter())
        .use(fakeAddonBuilderWithBuilderExtra);
      expect(builder.withExtra()).toBe("extra-value");
    });

    test("doesn't surface a builder extra on a chain that never used that addon", () => {
      const builder = createDeterministicTimeProvider
        .for(fakeDeterministicAdapter())
        .use(fakeAddonBuilder().factory);
      // @ts-expect-error - withExtra belongs to fakeAddonBuilderWithBuilderExtra, not this chain.
      expect(() => builder.withExtra()).toThrow();
    });
  });

  describe.each([
    [
      "asArranged",
      (builder: IDeterministicPluggedRuntimeBuilder<unknown>) => builder.asArranged().create(),
    ],
    [
      "asManual",
      (builder: IDeterministicPluggedRuntimeBuilder<unknown>) => builder.asManual().create(),
    ],
    [
      "asArranged().withTimeSequence",
      (builder: IDeterministicPluggedRuntimeBuilder<unknown>) =>
        builder.asArranged().withTimeSequence([0]).create(),
    ],
  ] as const)("%s().create()", (_name, create) => {
    test("builds and applies every used addon to the created runtime", () => {
      const { factory, calls } = fakeAddonBuilder();
      const builder = createDeterministicTimeProvider.for(fakeDeterministicAdapter()).use(factory);
      create(builder);
      expect(calls.create).toBe(1);
      expect(calls.applyToRuntime).toBe(1);
    });

    test("never builds an addon that was never used", () => {
      const { calls } = fakeAddonBuilder();
      const builder = createDeterministicTimeProvider.for(fakeDeterministicAdapter());
      create(builder);
      expect(calls.create).toBe(0);
    });

    test("applies every used addon when two different addon-builders are composed", () => {
      const { factory: factoryA, calls: callsA } = fakeAddonBuilder();
      const { factory: factoryB, calls: callsB } = fakeAddonBuilder();
      const builder = createDeterministicTimeProvider
        .for(fakeDeterministicAdapter())
        .use(factoryA)
        .use(factoryB);
      create(builder);
      expect(callsA.applyToRuntime).toBe(1);
      expect(callsB.applyToRuntime).toBe(1);
    });

    test("the composed provider's type excludes addon-only lifecycle members", () => {
      // Same regression as the system builder's - see that test for why.
      const builder = createDeterministicTimeProvider
        .for(fakeDeterministicAdapter())
        .use(fakeAddonBuilder().factory);
      const provider = create(builder);
      // @ts-expect-error - .runtime is addon-only; it must not be part of the composed type.
      const runtime = provider.runtime;
      // @ts-expect-error - .applyToRuntime is addon-only; it must not be part of the composed type.
      const applyToRuntime = provider.applyToRuntime;
      expect(runtime).toBe(undefined);
      expect(applyToRuntime).toBe(undefined);
    });
  });
});
