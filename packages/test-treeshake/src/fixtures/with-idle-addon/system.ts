import { createTimeProvider } from "../../../../core/dist/index.mjs";
import { adapter } from "../../../../adapter-native/dist/index.mjs";
import { addon } from "../../../../addon-idle/dist/index.mjs";

const timeProvider = createTimeProvider.for(adapter).use(addon).create();

timeProvider.scheduler.idle.request(() => console.log("idle")).dispose();
