import { describe, expect, test } from "vite-plus/test";
import {
  createTimeProvider,
  type IAddon,
  defineAdapter,
  defineUtcOnlyAdapter,
  type IAdapter,
  type IDateLibrary,
  type IUtcOnlyAdapter,
} from "@solidora/time";
import {
  createTimeProvider as createDeterministicTimeProvider,
  type IDeterministicTimeProviderBuilder,
} from "@solidora/time/deterministic";
import { numberLibrary } from "./number-library.ts";

const unknownLibrary = numberLibrary as unknown as IDateLibrary<unknown>;

function fakeSystemAdapter(): IUtcOnlyAdapter<unknown> {
  return defineUtcOnlyAdapter(unknownLibrary);
}

function fakeDeterministicAdapter(): IAdapter<unknown> {
  return defineAdapter(unknownLibrary);
}

/** An adapter that records the timezone of the last local time read. */
function fakeTimezoneCapturingAdapter(): {
  adapter: IAdapter<unknown>;
  getLastTimezone: () => string | undefined;
} {
  let lastTimezone: string | undefined;
  const adapter = defineAdapter<unknown>({
    ...unknownLibrary,
    localNow: (timezone) => {
      lastTimezone = timezone;
      return unknownLibrary.localNow(timezone);
    },
    localFromTimestamp: (timezone, timestamp) => {
      lastTimezone = timezone;
      return unknownLibrary.localFromTimestamp(timezone, timestamp);
    },
  });
  return { adapter, getLastTimezone: () => lastTimezone };
}

/** An addon adding `fake.calls`, the number of times it was attached. */
function fakeAddon(name = "fake"): IAddon<unknown, { [name: string]: { calls: number } }> & {
  calls: { attach: number };
} {
  const calls = { attach: 0 };
  return {
    name,
    calls,
    attach: () => ({ [name]: { calls: ++calls.attach } }),
  };
}

describe("RuntimeBuilder", () => {
  describe("createTimeProvider", () => {
    test.each([undefined, null])("throws a descriptive error for %s adapter", (undefinedValue) => {
      expect(() => {
        createTimeProvider(undefinedValue as unknown as IUtcOnlyAdapter<unknown>);
      }).toThrow("The given adapter is not defined");
    });

    test("uses the given timezone by default, not the host's", () => {
      const { adapter, getLastTimezone } = fakeTimezoneCapturingAdapter();
      createTimeProvider(adapter).asNative().create().clock.localNow();
      expect(getLastTimezone()).toBe("Etc/UTC");
    });
  });
});

describe("TimeProviderBuilder", () => {
  describe("use", () => {
    test("does not attach the addon yet", () => {
      const addon = fakeAddon();
      createTimeProvider(fakeSystemAdapter()).use(addon);
      expect(addon.calls.attach).toBe(0);
    });

    test("leaves the builder unchanged, so branches don't share addons (#203)", () => {
      const base = createTimeProvider(fakeSystemAdapter()).use(fakeAddon("base"));
      const a = base.use(fakeAddon("a")).asNative().create();
      const b = base.use(fakeAddon("b")).asNative().create();
      const names = (provider: object) => ["base", "a", "b"].filter((name) => name in provider);
      expect([a, b, base.asNative().create()].map(names)).toEqual([
        ["base", "a"],
        ["base", "b"],
        ["base"],
      ]);
    });

    test("throws when an addon of the same name is already used", () => {
      const builder = createTimeProvider(fakeSystemAdapter()).use(fakeAddon());
      expect(() => builder.use(fakeAddon())).toThrow("Addon 'fake' is already used");
    });

    test("throws a TypeError when given an uncalled addon factory", () => {
      const builder = createTimeProvider(fakeSystemAdapter());
      const factory = () => fakeAddon();
      // @ts-expect-error - use() takes the addon, not its factory.
      expect(() => builder.use(factory)).toThrow(
        new TypeError("use() takes an addon: call the addon factory, e.g. use(addon())"),
      );
    });
  });

  describe("create", () => {
    test("attaches every used addon once per created provider", () => {
      const builder = createTimeProvider(fakeSystemAdapter())
        .use(fakeAddon("a"))
        .use(fakeAddon("b"));
      builder.asNative().create();
      const provider = builder.asNative().create();
      expect([provider.a.calls, provider.b.calls]).toEqual([2, 2]);
    });
  });
});

describe("DeterministicRuntimeBuilder", () => {
  describe("createTimeProvider", () => {
    test("uses the given timezone by default, not the host's", () => {
      const { adapter, getLastTimezone } = fakeTimezoneCapturingAdapter();
      createDeterministicTimeProvider(adapter)
        .asArranged((arrange) => arrange.withFixedTime(0))
        .create()
        .clock.localNow();
      expect(getLastTimezone()).toBe("Etc/UTC");
    });
  });
});

describe("DeterministicTimeProviderBuilder", () => {
  describe("declared times", () => {
    const declare = {
      "withFixedTime()": (builder: IDeterministicTimeProviderBuilder<unknown>, date: Date) =>
        builder.asArranged((arrange) => arrange.withFixedTime(date)),
      "withTimeSequence() with a date": (
        builder: IDeterministicTimeProviderBuilder<unknown>,
        date: Date,
      ) => builder.asArranged((arrange) => arrange.withTimeSequence([date])),
      "withTimeSequence() with a step": (
        builder: IDeterministicTimeProviderBuilder<unknown>,
        date: Date,
      ) => builder.asArranged((arrange) => arrange.withTimeSequence([{ time: date }])),
      "withInitialTime()": (builder: IDeterministicTimeProviderBuilder<unknown>, date: Date) =>
        builder.asManual((manual) => manual.withInitialTime(date)),
    };

    test.each(Object.entries(declare))("%s ignores a later change of the date", (_name, start) => {
      const date = new Date(7);
      const builder = start(createDeterministicTimeProvider(fakeDeterministicAdapter()), date);
      date.setTime(99);
      expect(builder.create().clock.utcNow()).toBe(7);
    });

    test.each(Object.entries(declare))("%s rejects an invalid time at once", (_name, start) => {
      const builder = createDeterministicTimeProvider(
        defineAdapter<unknown>({
          ...unknownLibrary,
          toTimestamp: () => {
            throw new Error("Invalid time value");
          },
        }),
      );
      expect(() => start(builder, new Date(NaN))).toThrow("Invalid time value");
    });

    test("withTimeSequence() ignores a later change of a step", () => {
      const step = { time: 7 };
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter()).asArranged(
        (arrange) => arrange.withTimeSequence([step]),
      );
      step.time = 99;
      expect(builder.create().clock.utcNow()).toBe(7);
    });

    test("each provider created by a builder reads the sequence from its start", () => {
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter()).asArranged(
        (arrange) => arrange.withTimeSequence([1, 2]),
      );
      const first = builder.create();
      expect([first.clock.utcNow(), first.clock.utcNow()]).toEqual([1, 2]);
      expect(builder.create().clock.utcNow()).toBe(1);
    });
  });

  describe("asManual()", () => {
    test("accepts the smallest moveUntil timers limit, 1", () => {
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter());
      expect(() => builder.asManual((manual) => manual.withMoveUntilTimersLimit(1))).not.toThrow();
    });

    test("throws a TypeError when the callback doesn't return the options", () => {
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter());
      // @ts-expect-error - the options must be returned.
      expect(() => builder.asManual(() => undefined)).toThrow(
        new TypeError(
          "asManual() needs its callback to return the options it was given, e.g. (manual) => manual.withInitialTime(0)",
        ),
      );
    });

    test.each([null, {}, 0])("throws a TypeError when given %j instead of a callback", (value) => {
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter());
      expect(() => builder.asManual(value as never)).toThrow(
        new TypeError(
          "asManual() takes nothing, or a callback, e.g. (manual) => manual.withInitialTime(0)",
        ),
      );
    });

    test.each([0, 1.5, NaN])("throws a RangeError for a moveUntil timers limit of %s", (limit) => {
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter());
      expect(() => builder.asManual((manual) => manual.withMoveUntilTimersLimit(limit))).toThrow(
        new RangeError(`Invalid moveUntil timers limit: ${limit}`),
      );
    });
  });

  describe("asArranged()", () => {
    test("keeps the times as they were declared", () => {
      const times: (number | { time: number; as: "sleep" })[] = [0, { time: 10, as: "sleep" }];
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter()).asArranged(
        (arrange) => arrange.withTimeSequence(times, { whenExhausted: "cycle" }),
      );
      times.push(20);
      const provider = builder.create();
      expect([provider.clock.utcNow(), provider.clock.utcNow(), provider.clock.utcNow()]).toEqual([
        0, 10, 0,
      ]);
    });

    test("treats a class instance as a time, not as a step", () => {
      const date = new Date(7);
      const provider = createDeterministicTimeProvider(fakeDeterministicAdapter())
        .asArranged((arrange) => arrange.withTimeSequence([date]))
        .create();
      expect(provider.clock.utcNow()).toBe(7);
    });

    test("the last of withFixedTime() and withTimeSequence() wins", () => {
      const sequenceThenFixed = createDeterministicTimeProvider(fakeDeterministicAdapter())
        .asArranged((arrange) => arrange.withTimeSequence([5]).withFixedTime(0))
        .create();
      expect(sequenceThenFixed.clock.utcNow()).toBe(0);
      const fixedThenSequence = createDeterministicTimeProvider(fakeDeterministicAdapter())
        .asArranged((arrange) => arrange.withFixedTime(0).withTimeSequence([5]))
        .create();
      expect(fixedThenSequence.clock.utcNow()).toBe(5);
    });

    test("doesn't compile, and throws a TypeError, when the callback declares no time", () => {
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter());
      const message =
        "asArranged() needs its callback to declare a time and return the result, e.g. (arrange) => arrange.withFixedTime(0)";
      // @ts-expect-error - a time must be declared.
      expect(() => builder.asArranged((arrange) => arrange)).toThrow(new TypeError(message));
      // @ts-expect-error - the declared options must be returned.
      expect(() => builder.asArranged(() => undefined)).toThrow(new TypeError(message));
      expect(() =>
        builder.asArranged((arrange) => {
          arrange.withFixedTime(0);
          return createDeterministicTimeProvider(fakeDeterministicAdapter()).asArranged((other) =>
            other.withFixedTime(0),
          ) as never;
        }),
      ).toThrow(new TypeError(message));
    });

    test.each([undefined, null, {}])("throws a TypeError when given %j as callback", (value) => {
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter());
      expect(() => builder.asArranged(value as never)).toThrow(
        new TypeError("asArranged() takes a callback, e.g. (arrange) => arrange.withFixedTime(0)"),
      );
    });

    test("calls the callback once, when asArranged() is called", () => {
      let calls = 0;
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter()).asArranged(
        (arrange) => (calls++, arrange.withFixedTime(0)),
      );
      builder.create();
      builder.create();
      expect(calls).toBe(1);
    });
  });

  describe("use", () => {
    test("does not attach the addon yet", () => {
      const addon = fakeAddon();
      createDeterministicTimeProvider(fakeDeterministicAdapter()).use(addon);
      expect(addon.calls.attach).toBe(0);
    });

    test("leaves the builder unchanged, so branches don't share addons (#203)", () => {
      const base = createDeterministicTimeProvider(fakeDeterministicAdapter()).use(
        fakeAddon("base"),
      );
      const a = base.use(fakeAddon("a")).asManual().create();
      const b = base.use(fakeAddon("b")).asManual().create();
      const names = (provider: object) => ["base", "a", "b"].filter((name) => name in provider);
      expect([a, b, base.asManual().create()].map(names)).toEqual([
        ["base", "a"],
        ["base", "b"],
        ["base"],
      ]);
    });

    test("throws when an addon of the same name is already used", () => {
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter()).use(fakeAddon());
      expect(() => builder.use(fakeAddon())).toThrow("Addon 'fake' is already used");
    });

    test("throws a TypeError when given an uncalled addon factory", () => {
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter());
      const factory = () => fakeAddon();
      // @ts-expect-error - use() takes the addon, not its factory.
      expect(() => builder.use(factory)).toThrow(TypeError);
    });
  });

  describe.each([
    [
      "asArranged",
      (builder: IDeterministicTimeProviderBuilder<unknown>) =>
        builder.asArranged((arrange) => arrange.withFixedTime(0)).create(),
    ],
    [
      "asManual",
      (builder: IDeterministicTimeProviderBuilder<unknown>) => builder.asManual().create(),
    ],
    [
      "asArranged(withTimeSequence)",
      (builder: IDeterministicTimeProviderBuilder<unknown>) =>
        builder.asArranged((arrange) => arrange.withTimeSequence([0])).create(),
    ],
  ] as const)("%s().create()", (_name, create) => {
    test("attaches every used addon once per created provider", () => {
      const builder = createDeterministicTimeProvider(fakeDeterministicAdapter())
        .use(fakeAddon("a"))
        .use(fakeAddon("b"));
      create(builder);
      const provider = create(builder) as unknown as Record<string, { calls: number }>;
      expect([provider.a!.calls, provider.b!.calls]).toEqual([2, 2]);
    });

    test("gives the addon a host that can create queues", () => {
      let queues = 0;
      create(
        createDeterministicTimeProvider(fakeDeterministicAdapter()).use({
          name: "queues",
          attach: (host) => (host.createQueue(), ++queues, {}),
        }),
      );
      expect(queues).toBe(1);
    });
  });
});
