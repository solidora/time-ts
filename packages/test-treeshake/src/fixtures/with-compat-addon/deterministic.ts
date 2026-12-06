import { createTimeProvider } from "../../../../core/dist/deterministic.mjs";
import { adapter } from "../../../../adapter-native/dist/deterministic.mjs";
import { addon } from "../../../../addon-compat/dist/deterministic.mjs";

const manual = createTimeProvider.for(adapter).use(addon).asManual().create();

manual.compat.setTimeout(() => console.log("tick"), 10);
manual.clock.moveBy({ seconds: 1 });
