// Adapters copy these into a plain object: reads through this namespace cost vitest export getters.
export { createTimeProvider } from "@solidora/time/deterministic";
export { adapter } from "@solidora/time-adapter-native/deterministic";
export { addon as idleAddon } from "@solidora/time-addon-idle/deterministic";
export { addon as animationFrameAddon } from "@solidora/time-addon-animation-frame/deterministic";
export { addon as compatAddon } from "@solidora/time-addon-compat/deterministic";
export { addon as cronAddon } from "@solidora/time-addon-cron/deterministic";
