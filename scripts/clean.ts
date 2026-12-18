#!/usr/bin/env node
// Deletes installed dependencies, build output, coverage and mutation reports.
import { globSync, rmSync } from "node:fs";

const targets = globSync([
  "node_modules",
  "packages/*/dist",
  "packages/*/node_modules",
  "coverage/*",
  "reports/mutation",
]);

for (const target of targets) rmSync(target, { recursive: true, force: true });
