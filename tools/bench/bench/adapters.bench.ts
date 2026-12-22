/**
 * Each adapter's date library, through the same public calls: parse ISO strings into UTC (and,
 * for the adapters with timezones, local) dates, read the clock, and move it by calendar months.
 * The date libraries dominate the cost; a slower adapter glue or a wrong library call shows here.
 */
import type { IAdapter, IUtcOnlyAdapter } from "@solidora/time";
import { createTimeProvider } from "@solidora/time/deterministic";
import { adapter as dayjs } from "@solidora/time-adapter-dayjs";
import { adapter as luxon } from "@solidora/time-adapter-luxon";
import { adapter as moment } from "@solidora/time-adapter-moment";
import { adapter as momentTimezone } from "@solidora/time-adapter-moment-timezone";
import { adapter as native } from "@solidora/time-adapter-native";
import { adapter as temporal } from "@solidora/time-adapter-temporal";
import { benchmark } from "./harness.ts";

const ISO_STRINGS = Array.from({ length: 100 }, (_, index) =>
  new Date(Date.UTC(2026, index % 12, 1 + (index % 28), index % 24, index % 60)).toISOString(),
);

function benchmarkAdapter<TDate>(
  name: string,
  adapter: IAdapter<TDate> | IUtcOnlyAdapter<TDate>,
): void {
  benchmark(`adapter ${name}: convert 100 ISO strings, read the clock, move by 12 months`, {
    setup: () => {
      // Typed as a full adapter for one scenario over both kinds: the local-time calls below only
      // run on an adapter that has local time.
      const builder = createTimeProvider(adapter as IAdapter<TDate>).asManual((options) =>
        options.withInitialTime("2026-01-15T12:00:00.000Z"),
      );
      return (
        adapter.supportsLocalTime ? builder.withTimezone("America/New_York") : builder
      ).create();
    },
    run: ({ clock, converter }) => {
      let converted = 0;
      for (const iso of ISO_STRINGS) {
        converter.convertToUtc(iso);
        if (adapter.supportsLocalTime) converter.convertToLocal(iso);
        converted++;
      }
      for (let month = 0; month < 12; month++) {
        clock.utcNow();
        if (adapter.supportsLocalTime) clock.localNow();
        clock.moveBy({ months: 1 });
      }
      return { converted, timestamp: clock.timestampNow() };
    },
    check: ({ converted, timestamp }) =>
      converted === 100 && timestamp === Date.UTC(2027, 0, 15, 12),
    teardown: (provider) => provider.dispose(),
  });
}

benchmarkAdapter("native", native);
benchmarkAdapter("dayjs", dayjs);
benchmarkAdapter("luxon", luxon);
benchmarkAdapter("moment", moment);
benchmarkAdapter("moment-timezone", momentTimezone);
benchmarkAdapter("temporal", temporal);
