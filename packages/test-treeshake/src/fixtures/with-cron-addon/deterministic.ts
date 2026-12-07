import { createTimeProvider } from "../../../../core/dist/deterministic.mjs";
import { adapter } from "../../../../adapter-native/dist/deterministic.mjs";
import { addon } from "../../../../addon-cron/dist/deterministic.mjs";

const manual = createTimeProvider.for(adapter).use(addon).asManual().create();

manual.scheduler.cron.schedule("0 9 * * MON-FRI", () => console.log("tick"));
manual.clock.moveBy({ days: 1 });
