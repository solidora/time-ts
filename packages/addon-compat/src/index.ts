/** System compatibility addon.
 * @module */
import { addon } from "./addon.ts";

export type {
  ICompatAliasesRule,
  ICompatApi,
  ICompatPerformance,
  IPerformanceEntry,
  PerformanceEntryType,
  WithCompatAnimationFrameAliases,
  WithCompatApi,
  WithCompatIdleAliases,
} from "./types.ts";

export { addon };
export default addon;
