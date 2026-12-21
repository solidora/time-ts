import { describe, test, expect, vi, beforeEach, afterEach } from "vite-plus/test";
import type { IDeterministicTimeProviderBuilder } from "@solidora/time/deterministic";
import type { ITimeProviderBuilder } from "@solidora/time";
import { addon as deterministicCronAddon } from "@solidora/time-addon-cron/deterministic";
import { addon as systemCronAddon } from "@solidora/time-addon-cron";

/** Issue #177: `0 9 * * *` scheduled at 08:30, then the wall clock steps to `stepTo`. */
const WALL_STEP_CASES: [string, string, string[]][] = [
  [
    "2026-01-01T07:30:00.000Z",
    "fires at the scheduled wall time after a backward step",
    ["2026-01-01T09:00:00.000Z", "2026-01-02T09:00:00.000Z", "2026-01-03T09:00:00.000Z"],
  ],
  [
    "2026-01-01T09:30:00.000Z",
    "runs a skipped occurrence once after a forward step, then fires on time",
    ["2026-01-01T10:00:00.000Z", "2026-01-02T09:00:00.000Z", "2026-01-03T09:00:00.000Z"],
  ],
];

/*
 * Drives occurrences with .asManual()/clock.moveBy(), the only deterministic kind that can move
 * its own clock forward.
 */
export function testAddonCronManual<TDate>(
  getBuilder: () => IDeterministicTimeProviderBuilder<TDate>,
): void {
  const createSUT = function () {
    return getBuilder()
      .use(deterministicCronAddon())
      .asManual((manual) => manual.withInitialTime("2026-01-01T00:00:00.000Z")) // a Thursday
      .create();
  };

  describe("cron addon integration (manual)", () => {
    test("fires every occurrence a single moveBy() crosses, not just the first", () => {
      using sut = createSUT();

      let fires = 0;
      sut.scheduler.cron.schedule("0 9-17 * * MON,FRI", () => {
        fires++;
      });

      // Crosses Friday 2026-01-02 and Monday 2026-01-05 - 9 hourly occurrences each.
      sut.clock.moveBy({ days: 5 });

      expect(fires).toBe(18);
    });

    test("keeps firing correctly across further advances, not just the first batch", () => {
      using sut = createSUT();

      let fires = 0;
      sut.scheduler.cron.schedule("0 12 * * *", () => {
        fires++;
      });

      sut.clock.moveBy({ days: 3 });
      expect(fires).toBe(3); // 2026-01-01, -02, -03 at noon

      sut.clock.moveBy({ days: 2 });
      expect(fires).toBe(5); // + 2026-01-04, -05 at noon
    });

    test("disposing scheduled handle stops further occurrences mid-batch", () => {
      using sut = createSUT();

      let fires = 0;
      const handle = sut.scheduler.cron.schedule("0 * * * *", () => {
        fires++;
        if (fires === 3) {
          handle.dispose();
        }
      });

      sut.clock.moveBy({ hours: 10 });

      expect(fires).toBe(3);
    });

    describe("issue#177", () => {
      test.each(WALL_STEP_CASES)("snapped to %s: %s", (stepTo, _label, expected) => {
        using sut = createSUT();
        sut.clock.moveTo("2026-01-01T08:30:00.000Z");
        const fired: string[] = [];
        sut.scheduler.cron.schedule("0 9 * * *", () =>
          fired.push(new Date(sut.clock.timestampNow()).toISOString()),
        );
        sut.clock.moveTo(stepTo, { as: "snap" });
        sut.clock.moveTo("2026-01-03T12:00:00.000Z");
        expect(fired).toEqual(expected);
      });
    });
  });
}

/*
 * A fixed clock never advances (a fixed DeterministicRuntime never drains due timers), so a scheduled
 * occurrence can never become due - this only verifies scheduling doesn't fire prematurely or
 * throw on a frozen clock.
 */
export function testAddonCronFixed<TDate>(
  getBuilder: () => IDeterministicTimeProviderBuilder<TDate>,
): void {
  const createSUT = function () {
    return getBuilder()
      .use(deterministicCronAddon())
      .asArranged((arrange) => arrange.withFixedTime("2026-01-01T00:00:00.000Z"))
      .create();
  };

  describe("cron addon integration (fixed)", () => {
    test("never fires: a fixed clock never advances", () => {
      using sut = createSUT();

      let fires = 0;
      sut.scheduler.cron.schedule("* * * * *", () => {
        fires++;
      });

      sut.clock.utcNow();
      sut.clock.utcNow();

      expect(fires).toBe(0);
    });
  });
}

/*
 * An arranged time sequence only advances by being read via utcNow()/localNow() - one preset timestamp
 * consumed per read - so occurrences are driven by reading the clock instead of calling moveBy().
 * timestampNow() (what the cron addon itself uses) never consumes a step, so the starting instant
 * given to schedule() is whatever the sequence's first entry is; every sequence here starts with
 * that starting instant as its own first entry, and the reads that actually matter for the
 * assertions come after it.
 */
export function testAddonCronSequential<TDate>(
  getBuilder: () => IDeterministicTimeProviderBuilder<TDate>,
): void {
  describe("cron addon integration (sequential)", () => {
    test("fires every occurrence a single read crosses, not just the first", () => {
      using sut = getBuilder()
        .use(deterministicCronAddon())
        .asArranged((arrange) =>
          arrange.withTimeSequence([
            "2026-01-01T00:00:00.000Z", // a Thursday - the starting instant
            "2026-01-06T00:00:00.000Z", // 5 days later
          ]),
        )
        .create();

      let fires = 0;
      sut.scheduler.cron.schedule("0 9-17 * * MON,FRI", () => {
        fires++;
      });

      sut.clock.utcNow(); // consumes the starting instant, nothing due yet
      expect(fires).toBe(0);

      // Crosses Friday 2026-01-02 and Monday 2026-01-05 - 9 hourly occurrences each.
      sut.clock.utcNow();
      expect(fires).toBe(18);
    });

    test("keeps firing correctly across further reads, not just the first batch", () => {
      using sut = getBuilder()
        .use(deterministicCronAddon())
        .asArranged((arrange) =>
          arrange.withTimeSequence([
            "2026-01-01T00:00:00.000Z", // the starting instant
            "2026-01-04T00:00:00.000Z", // 3 days later
            "2026-01-06T00:00:00.000Z", // 2 more days
          ]),
        )
        .create();

      let fires = 0;
      sut.scheduler.cron.schedule("0 12 * * *", () => {
        fires++;
      });

      sut.clock.utcNow(); // consumes the starting instant
      expect(fires).toBe(0);

      sut.clock.utcNow();
      expect(fires).toBe(3); // 2026-01-01, -02, -03 at noon

      sut.clock.utcNow();
      expect(fires).toBe(5); // + 2026-01-04, -05 at noon
    });

    test("disposing scheduled handle stops further occurrences mid-batch", () => {
      using sut = getBuilder()
        .use(deterministicCronAddon())
        .asArranged((arrange) =>
          arrange.withTimeSequence([
            "2026-01-01T00:00:00.000Z", // the starting instant
            "2026-01-01T10:00:00.000Z", // 10 hours later
          ]),
        )
        .create();

      let fires = 0;
      using handle = sut.scheduler.cron.schedule("0 * * * *", () => {
        fires++;
        if (fires === 3) {
          handle.dispose();
        }
      });

      sut.clock.utcNow(); // consumes the starting instant
      expect(fires).toBe(0);

      sut.clock.utcNow();
      expect(fires).toBe(3);
    });
  });
}

/*
 * A system runtime runs on the real clock, so occurrences are driven with fake timers instead of
 * clock.moveBy()/reading the sequence - vi.advanceTimersByTime() plays the same role here that
 * clock.moveBy() plays for the manual runtime.
 */
export function testAddonCronSystem<TDate>(getBuilder: () => ITimeProviderBuilder<TDate>): void {
  const createSUT = () => getBuilder().use(systemCronAddon()).asNative().create();

  describe("cron addon integration (system)", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2026-01-01T00:00:00.000Z")); // a Thursday
    });
    afterEach(() => {
      vi.useRealTimers();
    });

    test("fires every occurrence a single timer advance crosses, not just the first", () => {
      const sut = createSUT();

      let fires = 0;
      sut.scheduler.cron.schedule("0 9-17 * * MON,FRI", () => {
        fires++;
      });

      // Crosses Friday 2026-01-02 and Monday 2026-01-05 - 9 hourly occurrences each.
      vi.advanceTimersByTime(5 * 24 * 60 * 60 * 1000);

      expect(fires).toBe(18);
    });

    test("keeps firing correctly across further advances, not just the first batch", () => {
      const sut = createSUT();

      let fires = 0;
      sut.scheduler.cron.schedule("0 12 * * *", () => {
        fires++;
      });

      vi.advanceTimersByTime(3 * 24 * 60 * 60 * 1000);
      expect(fires).toBe(3); // 2026-01-01, -02, -03 at noon

      vi.advanceTimersByTime(2 * 24 * 60 * 60 * 1000);
      expect(fires).toBe(5); // + 2026-01-04, -05 at noon
    });

    test("disposing scheduled handle stops further occurrences mid-batch", () => {
      const sut = createSUT();

      let fires = 0;
      const handle = sut.scheduler.cron.schedule("0 * * * *", () => {
        fires++;
        if (fires === 3) {
          handle.dispose();
        }
      });

      vi.advanceTimersByTime(10 * 60 * 60 * 1000);

      expect(fires).toBe(3);
    });

    describe("issue#177", () => {
      test.each(WALL_STEP_CASES)("stepped to %s: %s", (stepTo, _label, expected) => {
        vi.setSystemTime(new Date("2026-01-01T08:30:00.000Z"));
        const sut = createSUT();
        const fired: string[] = [];
        sut.scheduler.cron.schedule("0 9 * * *", () =>
          fired.push(new Date(sut.clock.timestampNow()).toISOString()),
        );
        vi.setSystemTime(new Date(stepTo));
        vi.advanceTimersByTime(Date.parse("2026-01-03T12:00:00.000Z") - Date.parse(stepTo));
        expect(fired).toEqual(expected);
      });
    });
  });
}
