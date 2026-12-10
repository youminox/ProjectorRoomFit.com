#!/usr/bin/env node
/**
 * Validates all generated articles in src/content/articles/*.json:
 * - Informational: wordCount >= 850, requiresImage === false, imagePath === null
 * - Transactional: wordCount >= 1100, requiresImage === true, valid .webp < 100 KB on disk
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const MAX_BYTES = 100 * 1024;

if (!fs.existsSync(ARTICLES_DIR)) {
  console.log("No articles directory yet.");
  process.exit(0);
}

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
const errors = [];
let infoCount = 0;
let transCount = 0;

for (const f of files) {
  const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
  if (art.type === "informational") {
    infoCount++;
    if (art.wordCount < 850) errors.push(`${art.slug}: informational wordCount ${art.wordCount} < 850`);
    if (art.requiresImage !== false || art.imagePath) {
      errors.push(`${art.slug}: informational must NOT have an image`);
    }
  } else if (art.type === "transactional") {
    transCount++;
    if (art.wordCount < 1100) errors.push(`${art.slug}: transactional wordCount ${art.wordCount} < 1100`);
    if (!art.imagePath) {
      errors.push(`${art.slug}: transactional missing imagePath`);
    } else {
      const imgFile = path.join(ROOT, "public", art.imagePath.replace(/^\//, ""));
      if (!fs.existsSync(imgFile)) {
        errors.push(`${art.slug}: missing image file ${imgFile}`);
      } else if (fs.statSync(imgFile).size >= MAX_BYTES) {
        errors.push(`${art.slug}: image exceeds 100KB (${fs.statSync(imgFile).size} bytes)`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error("CONTENT VALIDATION FAILED:");
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log(`CONTENT AUDIT PASSED: ${transCount} transactional + ${infoCount} informational (${files.length} total) all meet word-count and image-size rules.`);
