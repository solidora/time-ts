import { createTimeProvider } from "../../../../core/dist/index.mjs";
import { adapter } from "../../../../adapter-native/dist/index.mjs";

const timeProvider = createTimeProvider(adapter).asNative().create();

console.log(timeProvider.clock.utcNow());
