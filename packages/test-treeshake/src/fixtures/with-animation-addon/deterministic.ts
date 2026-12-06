import { createTimeProvider } from "../../../../core/dist/deterministic.mjs";
import { adapter } from "../../../../adapter-native/dist/deterministic.mjs";
import { addon } from "../../../../addon-animation-frame/dist/deterministic.mjs";

const manual = createTimeProvider.for(adapter).use(addon).asManual().create();

{
  using handle = manual.scheduler.animation.scheduleFrame(() => console.log("frame"));
  manual.clock.moveBy({ milliseconds: 20 });
  handle.dispose();
}
