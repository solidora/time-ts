import { createTimeProvider } from "../../../../core/dist/index.mjs";
import { adapter } from "../../../../adapter-native/dist/index.mjs";
import { addon } from "../../../../addon-animation-frame/dist/index.mjs";

const timeProvider = createTimeProvider(adapter).use(addon()).asNative().create();

timeProvider.scheduler.animation.scheduleFrame(() => console.log("frame")).dispose();
