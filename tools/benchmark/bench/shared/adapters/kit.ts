// Adapters copy these into a plain object: reads through this namespace cost vitest export getters.
// The gate copies this file as kit.mjs next to its baseline build: keep it plain JavaScript.
import { adapter as nativeAdapter } from "@solidora/time-adapter-native";
export { createTimeProvider } from "@solidora/time/deterministic";
export { addon as idleAddon } from "@solidora/time-addon-idle/deterministic";
export { addon as animationFrameAddon } from "@solidora/time-addon-animation-frame/deterministic";
export { addon as compatAddon } from "@solidora/time-addon-compat/deterministic";
export { addon as cronAddon } from "@solidora/time-addon-cron/deterministic";

/*
 * The gate's baseline build can predate one adapter per package, when the root entry held only
 * the system adapter: fall back to its `/deterministic` entry then. Drop the fallback once the
 * newest BENCHMARK.md entry has `defineAdapter()`.
 */
// Joined at run time: the entry no longer exists in this build, so tools must not resolve it.
const legacyDeterministicEntry = ["@solidora/time-adapter-native", "deterministic"].join("/");
export const adapter =
  "library" in nativeAdapter ? nativeAdapter : (await import(legacyDeterministicEntry)).adapter;
