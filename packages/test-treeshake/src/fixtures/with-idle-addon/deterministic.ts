import { createTimeProvider } from "../../../../core/dist/deterministic.mjs";
import { adapter } from "../../../../adapter-native/dist/deterministic.mjs";
import { addon } from "../../../../addon-idle/dist/deterministic.mjs";

const manual = createTimeProvider.for(adapter).use(addon).asManual().create();

manual.scheduler.idle.request(() => console.log("idle"));
manual.scheduler.idle.drain();
