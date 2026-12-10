#!/usr/bin/env node
/**
 * Audits data/seo-plan.json for:
 * - Exact counts: 1500 transactional + 100 informational = 1600 total
 * - 0 duplicate slugs, 0 duplicate primaryKeywords, 0 duplicate titles
 * - Strict requiresImage separation (true for transactional, false for informational)
 * - Valid targetTransactionalSlug references
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const items = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const trans = items.filter((i) => i.type === "transactional");
const info = items.filter((i) => i.type === "informational");

const errors = [];
if (trans.length !== 1500) errors.push(`Expected 1500 transactional, got ${trans.length}`);
if (info.length !== 100) errors.push(`Expected 100 informational, got ${info.length}`);
if (items.length !== 1600) errors.push(`Expected 1600 total, got ${items.length}`);

const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const transSlugs = new Set(trans.map((t) => t.slug));

for (const item of items) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  keywords.add(kw);

  const tt = item.title.toLowerCase().trim();
  if (titles.has(tt)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(tt);

  if (item.type === "transactional") {
    if (item.requiresImage !== true) errors.push(`Transactional missing requiresImage=true: ${item.slug}`);
    if (!item.uniqueVisualBrief) errors.push(`Transactional missing uniqueVisualBrief: ${item.slug}`);
    if (item.minWords < 1100) errors.push(`Transactional minWords < 1100: ${item.slug}`);
  } else if (item.type === "informational") {
    if (item.requiresImage !== false) errors.push(`Informational has requiresImage!=false: ${item.slug}`);
    if (item.uniqueVisualBrief !== null) errors.push(`Informational has non-null uniqueVisualBrief: ${item.slug}`);
    if (item.minWords < 850) errors.push(`Informational minWords < 850: ${item.slug}`);
  }

  if (!transSlugs.has(item.targetTransactionalSlug)) {
    errors.push(`Invalid targetTransactionalSlug (${item.targetTransactionalSlug}) on ${item.slug}`);
  }
}

if (errors.length > 0) {
  console.error("SEO PLAN VALIDATION FAILED:");
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log(`SEO PLAN AUDIT PASSED: ${trans.length} transactional + ${info.length} informational = ${items.length} total | 0 duplicate slugs | 0 keyword cannibalization.`);
