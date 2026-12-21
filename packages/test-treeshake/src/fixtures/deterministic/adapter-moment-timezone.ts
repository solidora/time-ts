import { createTimeProvider } from "../../../../core/dist/deterministic.mjs";
import { adapter } from "../../../../adapter-moment-timezone/dist/index.mjs";

const builder = createTimeProvider(adapter);

const fixed = builder.asArranged((arrange) => arrange.withFixedTime(0)).create();
console.log(fixed.clock.utcNow());

const manual = builder.asManual().create();
console.log(manual.clock.utcNow());
manual.clock.moveBy({ seconds: 1 });

const sequential = builder.asArranged((arrange) => arrange.withTimeSequence([0])).create();
console.log(sequential.clock.utcNow());
