import { createTimeProvider } from "../../../../core/dist/index.mjs";
import { adapter } from "../../../../adapter-native/dist/index.mjs";
import { addon } from "../../../../addon-compat/dist/index.mjs";

const timeProvider = createTimeProvider.for(adapter).use(addon).create();

timeProvider.compat.clearTimeout(timeProvider.compat.setTimeout(() => {}, 10));
