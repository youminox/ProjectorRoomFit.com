#!/usr/bin/env node
/**
 * Continuous Stage 2 runner: runs produce-batch.mjs in batches of 25
 * until 0 pending items remain in data/seo-plan.json (1,600 / 1,600 completed).
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");

while (true) {
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const pending = plan.filter((p) => p.status === "pending").length;
  const completed = plan.length - pending;
  console.log(`\n=== STAGE 2 PROGRESS: ${completed}/${plan.length} completed (${pending} pending) ===`);
  if (pending === 0) {
    console.log("ALL 1,600 ARTICLES COMPLETED!");
    break;
  }
  execSync("node scripts/produce-batch.mjs --type transactional --limit 25 --concurrency 3", {
    stdio: "inherit",
  });
}
