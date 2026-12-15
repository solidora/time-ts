// The global Temporal a Deno 1.x user declares when their compiler options leave out the
// deno.unstable lib (Deno 2 ships it). Unlike the TypeScript 5 snippet (temporal.d.ts), it also
// declares the values the adapter's sources use, since Deno type-checks sources, not .d.ts.
import type { Temporal as Polyfill } from "@js-temporal/polyfill";

declare global {
  namespace Temporal {
    type Instant = Polyfill.Instant;
    type ZonedDateTime = Polyfill.ZonedDateTime;
    const Instant: typeof Polyfill.Instant;
    const Now: typeof Polyfill.Now;
  }
}
