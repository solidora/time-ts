import { describe, expect, test } from "vite-plus/test";
import {
  createTimeProvider,
  defineAdapter,
  type IAddon,
  type IAddonTypeRule,
  type IDateLibrary,
} from "@solidora/time";
import { createTimeProvider as createDeterministicTimeProvider } from "@solidora/time/deterministic";
import { numberLibrary } from "./number-library.ts";

const adapter = defineAdapter(numberLibrary as unknown as IDateLibrary<number>);

const addon = <TSurface extends object>(
  name: string,
  surface: () => TSurface,
): IAddon<number, TSurface> => ({ name, attach: surface });

describe("addon surfaces", () => {
  test("merge into the provider's existing objects", () => {
    const api = { run: () => 1 };
    const provider = createTimeProvider(adapter)
      .use(addon("nested", () => ({ scheduler: { nested: api } })))
      .asNative()
      .create();
    expect(provider.scheduler.nested).toBe(api);
    expect(provider.scheduler.timers).toBeDefined();
  });

  test("merge into what an earlier addon added", () => {
    const provider = createTimeProvider(adapter)
      .use(addon("first", () => ({ shared: { first: 1 } })))
      .use(addon("second", () => ({ shared: { second: 2 } })))
      .asNative()
      .create();
    expect(provider.shared).toEqual({ first: 1, second: 2 });
  });

  test("add a class instance as it is, without merging into it", () => {
    class Api {
      readonly value = 1;
    }
    const provider = createTimeProvider(adapter)
      .use(addon("first", () => ({ api: new Api() })))
      .asNative()
      .create();
    expect(provider.api).toBeInstanceOf(Api);
  });

  test("are read-only on the provider", () => {
    const provider = createTimeProvider(adapter)
      .use(addon("constant", () => ({ constant: 1 })))
      .asNative()
      .create();
    expect(Object.getOwnPropertyDescriptor(provider, "constant")).toEqual({
      value: 1,
      enumerable: true,
      configurable: false,
      writable: false,
    });
  });

  test.each<[string, () => object]>([
    ["clock", () => ({ clock: 1 })],
    ["scheduler.timers", () => ({ scheduler: { timers: 1 } })],
  ])("throw when they add a member the provider has (%s)", (path, surface) => {
    const builder = createTimeProvider(adapter).use(addon("clash", surface));
    expect(() => builder.asNative().create()).toThrow(
      `Addon 'clash' adds '${path}', which the provider already has`,
    );
  });
});

describe("addon complete()", () => {
  const completing: IAddon<number, object> = {
    name: "completing",
    attach: () => ({}),
    complete: (provider) =>
      "source" in provider ? { alias: (provider as { source: number }).source } : undefined,
  };

  test.each([
    ["before", [completing, addon("source", () => ({ source: 7 }))]],
    ["after", [addon("source", () => ({ source: 7 })), completing]],
  ] as const)("sees addons used %s it", (_order, addons) => {
    const provider = addons
      .reduce(
        (builder, used) => builder.use(used as IAddon<number, object>),
        createTimeProvider(adapter),
      )
      .asNative()
      .create();
    expect((provider as unknown as { alias: number }).alias).toBe(7);
  });

  test("adds nothing when it returns undefined", () => {
    const provider = createTimeProvider(adapter).use(completing).asNative().create();
    expect("alias" in provider).toBe(false);
  });
});

interface IAliasRule extends IAddonTypeRule {
  readonly result: this["provider"] extends { source: infer TSource }
    ? { alias: TSource }
    : unknown;
}

const aliasing: IAddon<number, { aliasing: true }, IAliasRule> = {
  name: "aliasing",
  attach: () => ({ aliasing: true }),
  complete: (provider) =>
    "source" in provider ? { alias: (provider as { source: unknown }).source } : undefined,
};

describe("addon type rules", () => {
  test("type the created provider from every used addon, in any order", () => {
    const source = addon("source", () => ({ source: "seven" as const }));
    const before = createDeterministicTimeProvider(adapter).use(aliasing).use(source);
    const after = createDeterministicTimeProvider(adapter).use(source).use(aliasing);
    // The assignments are the type check: `alias` is "seven", not unknown or optional.
    const fromBefore: "seven" = before.asManual().create().alias;
    const fromAfter: "seven" = after
      .asArranged((arrange) => arrange.withFixedTime(0))
      .create().alias;
    expect([fromBefore, fromAfter]).toEqual(["seven", "seven"]);
  });

  test("add nothing when their condition fails", () => {
    const provider = createTimeProvider(adapter).use(aliasing).asNative().create();
    // @ts-expect-error - no `source` addon, so no `alias`.
    expect(provider.alias).toBeUndefined();
  });
});

describe("addon host", () => {
  test("forwards the provider's members", () => {
    let host: Parameters<IAddon<number, object>["attach"]>[0] | undefined;
    const provider = createTimeProvider(adapter)
      .use({ name: "host", attach: (given) => ((host = given), {}) })
      .asNative()
      .create();
    expect([host!.clock, host!.timers, host!.microtasks, host!.timings]).toEqual([
      provider.clock,
      provider.scheduler.timers,
      provider.scheduler.microtasks,
      provider.timings,
    ]);
    expect(host!.calendarScheme.toTimestamp(5)).toBe(5);
    expect(() => host!.assertIsNotDisposed()).not.toThrow();
    provider.dispose();
    expect(() => host!.assertIsNotDisposed()).toThrow("Invalid operation on a disposed runtime");
  });

  test("creates deterministic queues that fire with the clock, apart from timers", () => {
    const fired: string[] = [];
    let queue: { pendingCount: number } | undefined;
    const provider = createDeterministicTimeProvider(adapter)
      .use({
        name: "queue",
        attach: (host) => {
          const created = host.createQueue();
          created.schedule({ milliseconds: 10 }, () => fired.push("queued"));
          queue = created;
          return {};
        },
      })
      .asManual()
      .create();
    expect([queue!.pendingCount, provider.scheduler.timers.pendingCount]).toEqual([1, 0]);
    provider.clock.moveBy({ milliseconds: 10 });
    expect([fired, queue!.pendingCount]).toEqual([["queued"], 0]);
  });
});
