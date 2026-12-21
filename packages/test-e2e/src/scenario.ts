/**
 * End-to-end smoke scenario shared by every adapter: builds the system and deterministic
 * providers with every addon from the published entry points, then drives each public surface
 * once. A scenario passes when it runs to the end; `check` throws on the few invariants whose
 * value matters, so the process exits non-zero with a message saying which one broke.
 */
import "./polyfills.ts";
import {
  asap,
  createTimeProvider as createSystemTimeProvider,
  type IAdapter,
  type ITimeProvider,
  type IUtcOnlyAdapter,
  type IUtcOnlyTimeProvider,
} from "@solidora/time";
import {
  createTimeProvider as createDeterministicTimeProvider,
  type IDeterministicTimeProvider,
  type IUtcOnlyDeterministicTimeProvider,
} from "@solidora/time/deterministic";
import {
  addon as systemAnimationFrame,
  type IAnimationFrameApi,
  type WithAnimationFrameApi,
} from "@solidora/time-addon-animation-frame";
import { addon as deterministicAnimationFrame } from "@solidora/time-addon-animation-frame/deterministic";
import { addon as systemCompat } from "@solidora/time-addon-compat";
import {
  addon as deterministicCompat,
  type WithCompatAnimationFrameAliases,
  type WithCompatApi,
  type WithCompatIdleAliases,
} from "@solidora/time-addon-compat/deterministic";
import { addon as systemCron, type WithCronApi } from "@solidora/time-addon-cron";
import { addon as deterministicCron } from "@solidora/time-addon-cron/deterministic";
import { addon as systemEta, type WithEtaApi } from "@solidora/time-addon-eta";
import { addon as deterministicEta } from "@solidora/time-addon-eta/deterministic";
import { addon as systemIdle, type IIdleApi, type WithIdleApi } from "@solidora/time-addon-idle";
import { addon as deterministicIdle } from "@solidora/time-addon-idle/deterministic";

type Addons<TDate> = WithAnimationFrameApi<TDate> &
  WithCompatApi<TDate> &
  WithCronApi<TDate> &
  WithEtaApi<TDate> &
  WithIdleApi &
  WithCompatIdleAliases<IIdleApi["request"]> &
  WithCompatAnimationFrameAliases<IAnimationFrameApi<TDate>["scheduleFrame"]>;
type AnyProvider<TDate> = (ITimeProvider<TDate> | IUtcOnlyTimeProvider<TDate>) & Addons<TDate>;
type AnyDeterministic<TDate> = (
  | IDeterministicTimeProvider<TDate>
  | IUtcOnlyDeterministicTimeProvider<TDate>
) &
  Addons<TDate>;

interface Underlying<TDate> {
  /** UTC-only adapters expose no local time: their local methods throw at runtime. */
  readonly utcOnly?: boolean;
  readonly isoString: () => string;
  readonly toMs: (time: TDate) => number;
}

function check(condition: boolean, message: string): void {
  if (!condition) throw new Error(`smoke check failed: ${message}`);
}

const step = (name: string, run: () => void) => {
  try {
    run();
  } catch (error) {
    throw new Error(`step "${name}" failed`, { cause: error });
  }
};

export function runScenario<TDate>(
  adapter: IAdapter<TDate> | IUtcOnlyAdapter<TDate>,
  underlying: Underlying<TDate>,
): void {
  step("Symbol.dispose", () => check(typeof Symbol.dispose === "symbol", "Symbol.dispose exists"));

  // oxlint-disable-next-line typescript/no-explicit-any -- one scenario for both adapter kinds
  const system = createSystemTimeProvider(adapter as any)
    .use(systemAnimationFrame())
    .use(systemCron())
    .use(systemEta())
    .use(systemIdle())
    // last: compat adds the aliases of the animation and idle addons in any order
    .use(systemCompat());
  // oxlint-disable-next-line typescript/no-explicit-any -- one scenario for both adapter kinds
  const deterministic = createDeterministicTimeProvider(adapter as any)
    .use(deterministicCompat())
    .use(deterministicAnimationFrame({ hostFramesRate: 50 }))
    .use(deterministicCron())
    .use(deterministicEta())
    .use(deterministicIdle());

  {
    using provider = system.asNative().create() as AnyProvider<TDate>;
    step("system provider", () => {
      exercise(provider, underlying);
      exerciseTimers(provider);
    });
  }
  const deterministicKinds = {
    "arranged fixed": () =>
      deterministic.asArranged((arrange) => arrange.withFixedTime(0)).create(),
    manual: () => deterministic.asManual().create(),
    "arranged sequence": () =>
      deterministic
        .asArranged((arrange) => arrange.withTimeSequence([0], { whenExhausted: "repeatLast" }))
        .create(),
  };
  for (const [kind, create] of Object.entries(deterministicKinds)) {
    using provider = create() as AnyDeterministic<TDate>;
    step(`${kind} provider`, () => {
      exercise(provider, underlying);
      if (kind === "arranged fixed") checkRefusesTimers(provider);
      else exerciseTimers(provider);
      provider.scheduler.microtasks.drain();
    });
  }

  step("manual clock moves", () => {
    using provider = deterministic.asManual().create();
    const { clock, scheduler } = provider;
    let fired = 0;
    scheduler.timers.once({ seconds: 1 }, () => fired++);
    clock.moveBy({ hours: 1 }, { as: "snap" });
    clock.moveTo("nextTimer");
    clock.moveBy({ seconds: 1 }, { as: "sleep" });
    check(fired === 1 && scheduler.timers.pendingCount === 0, "the timer fired once");
    check(clock.timestampNow() === 3_602_000, `timestamp is ${clock.timestampNow()}`);
    check(clock.monotonicNow() === 2000, `monotonic is ${clock.monotonicNow()}`);
  });

  step("disposal", () => {
    let pending: () => number;
    {
      using provider = deterministic.asManual().create();
      provider.scheduler.timers.once({ seconds: 1 }, () => {});
      pending = () => provider.scheduler.timers.pendingCount;
      check(pending() === 1, "one timer pending");
    }
    check(pending() === 0, "leaving the using block disposed the provider");
  });
}

function exercise<TDate>(provider: AnyProvider<TDate>, underlying: Underlying<TDate>): void {
  const { clock, converter, scheduler, timings, compat } = provider;
  underlying.toMs(clock.utcNow());
  underlying.toMs(converter.convertToUtc(underlying.isoString()));
  if (!underlying.utcOnly) {
    const local = provider as ITimeProvider<TDate>;
    underlying.toMs(local.clock.localNow());
    underlying.toMs(local.converter.convertToLocal(underlying.isoString()));
    local.clock.withTimezone("Pacific/Kiritimati").localNow();
  }
  clock.monotonicNow();

  timings.mark("smoke");
  check(timings.entries({ name: "smoke" }).length === 1, "one timing mark recorded");
  timings.clear({ name: "smoke" });

  scheduler.microtasks.queue(() => {});

  scheduler.animation.scheduleFrame(() => {}).dispose();
  scheduler.idle.request(() => {}).dispose();
  compat.cancelAnimationFrame(compat.requestAnimationFrame(() => {}));
  compat.cancelIdleCallback(compat.requestIdleCallback(() => {}));
  compat.queueMicrotask(() => {});
  compat.performance.now();
  compat.performance.mark("smoke");
  compat.performance.measure("smoke-measure", "smoke");
  compat.performance.clearMeasures("smoke-measure");
  compat.performance.clearMarks("smoke");
  compat.performance.getEntriesByType("mark");
}

/** What needs a clock that moves: a fixed one refuses timers. */
function exerciseTimers<TDate>(provider: AnyProvider<TDate>): void {
  const { scheduler, compat } = provider;
  scheduler.timers.every(asap(), () => {}).dispose();
  scheduler.timers.recurring(() => false).dispose();
  scheduler.timers.once(asap(), () => {}).dispose();
  scheduler.cron
    .schedule(
      {
        month: { from: "JAN", to: "FEB" },
        dayOfMonth: "12",
        dayOfWeek: "FRI",
        hour: { from: 1, to: 2 },
        minute: { from: "3", to: "4" },
      },
      () => {},
    )
    .dispose();

  const eta = provider.eta
    .estimate()
    .withKnownTotal(100)
    .withAlgorithm("complete")
    .withNotificationInterval(500)
    .start(() => {});
  eta.progress(10);
  eta.progressTo(50);
  eta.done();
  eta.abandon();
  compat.clearInterval(compat.setInterval(() => {}));
  compat.clearTimeout(compat.setTimeout(() => {}));
}

function checkRefusesTimers<TDate>(provider: AnyProvider<TDate>): void {
  let message = "";
  try {
    provider.scheduler.timers.once(asap(), () => {});
  } catch (error) {
    message = String(error);
  }
  check(
    message.includes("A fixed clock never fires timers"),
    `once() on a fixed clock: ${message}`,
  );
}
