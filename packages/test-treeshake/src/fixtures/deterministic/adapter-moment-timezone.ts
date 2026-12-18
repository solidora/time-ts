import { createTimeProvider } from "../../../../core/dist/deterministic.mjs";
import { adapter } from "../../../../adapter-moment-timezone/dist/deterministic.mjs";

const builder = createTimeProvider.for(adapter);

const fixed = builder.asArranged().create();
console.log(fixed.clock.utcNow());

const manual = builder.asManual().create();
console.log(manual.clock.utcNow());
manual.clock.moveBy({ seconds: 1 });

const sequential = builder.asArranged().withTimeSequence([0]).create();
console.log(sequential.clock.utcNow());
