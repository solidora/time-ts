import { createTimeProvider } from "../../../../core/dist/index.mjs";
import { adapter } from "../../../../adapter-native/dist/index.mjs";
import { addon } from "../../../../addon-cron/dist/index.mjs";

const timeProvider = createTimeProvider(adapter).use(addon()).asNative().create();

timeProvider.scheduler.cron.schedule("0 9 * * MON-FRI", () => console.log("tick"));
