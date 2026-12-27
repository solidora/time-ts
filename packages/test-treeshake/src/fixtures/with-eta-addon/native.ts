import { createTimeProvider } from "../../../../core/dist/index.mjs";
import { adapter } from "../../../../adapter-native/dist/index.mjs";
import { addon } from "../../../../addon-eta/dist/index.mjs";

const timeProvider = createTimeProvider(adapter).use(addon()).asNative().create();

console.log(timeProvider.eta.estimate());
