import { createTimeProvider } from "../../../../core/dist/index.mjs";
import { adapter } from "../../../../adapter-moment-timezone/dist/index.mjs";

const timeProvider = createTimeProvider(adapter).asNative().create();

console.log(timeProvider.clock.utcNow());
