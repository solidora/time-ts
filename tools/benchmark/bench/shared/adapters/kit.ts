// Adapters copy these into a plain object: reads through this namespace cost vitest export getters.
// The gate copies this file as kit.mjs next to its baseline build: keep it plain JavaScript.
export { adapter } from "@solidora/time-adapter-native";
export { createTimeProvider } from "@solidora/time/deterministic";
export { addon as idleAddon } from "@solidora/time-addon-idle/deterministic";
export { addon as animationFrameAddon } from "@solidora/time-addon-animation-frame/deterministic";
export { addon as compatAddon } from "@solidora/time-addon-compat/deterministic";
export { addon as cronAddon } from "@solidora/time-addon-cron/deterministic";
