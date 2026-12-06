import { createTimeProvider } from "../../../../core/dist/index.mjs";
import { adapter } from "../../../../adapter-dayjs/dist/index.mjs";

const timeProvider = createTimeProvider.for(adapter).create();

console.log(timeProvider.clock.utcNow());
