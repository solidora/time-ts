import { createTimeProvider } from "../../../../core/dist/deterministic.mjs";
import { adapter } from "../../../../adapter-native/dist/deterministic.mjs";
import { addon } from "../../../../addon-eta/dist/deterministic.mjs";

const manual = createTimeProvider.for(adapter).use(addon).asManual().create();

console.log(manual.eta.estimate());
