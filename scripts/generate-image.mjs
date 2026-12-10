#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for ProjectorRoomFit.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `projectorroomfit-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * optimizes via `sharp` to strictly < 100 KB (<= 98 KB target), and enforces anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/projectorroomfit-images";
const TOKEN = "prf-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm editorial eye-level framing across a home theater room",
  "50mm shallow depth-of-field close-up on projector lens and chassis",
  "three-quarter wide angle showing a wall-mounted screen and seating",
  "diagonal architectural shot from sofa corner toward the projection wall",
  "low-angle shot highlighting a sleek UST credenza setup",
  "eye-level side profile of ceiling-mounted projector and drop pole",
  "40mm clean bedroom setup shot with bedside table projection",
  "tight 85mm detail of tensioned ALR screen bezel and ambient light",
];

const LIGHTINGS = [
  "soft diffused late-afternoon window light with warm interior lamps",
  "dimmed evening cinema ambiance with subtle bias lighting behind screen",
  "crisp neutral daytime living room light with sheer curtains",
  "darkened basement theater with warm recessed step lights",
  "cozy bedroom warm 2700K bedside lamp glow",
  "clean studio architectural lighting with balanced contrast",
];

const SETTINGS = [
  "modern American suburban living room with oak floors",
  "finished dark-walled basement home theater with acoustic panels",
  "minimalist apartment bedroom with upholstered headboard",
  "compact urban studio apartment with clean white drywall",
  "bright contemporary family media room with sectional sofa",
  "converted spare room gaming and cinema den",
];

const PALETTES = [
  "matte charcoal chassis, warm walnut wood, soft ivory walls, brass accents",
  "brushed aluminum, slate gray fabric, deep navy wall, warm amber",
  "crisp white drywall, matte black velvet screen frame, natural oak",
  "espresso credenza, warm linen sofa, charcoal acoustic felt, soft gold",
  "nordic birch, matte black mount hardware, sage throw blanket, cream",
  "midnight blue accent wall, warm leather seating, brushed steel",
];

let usedCache = null;
let nextPromptIdx = null;

function ensureUsedLoaded() {
  if (usedCache !== null) return;
  if (!fs.existsSync(USED_PROMPTS_PATH)) {
    usedCache = [];
  } else {
    try {
      usedCache = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    } catch {
      usedCache = [];
    }
  }
  nextPromptIdx = usedCache.length;
}

function appendUsedPrompt(entry) {
  ensureUsedLoaded();
  usedCache.push(entry);
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(usedCache, null, 2), "utf8");
}

async function compressToUnder100KB(buf) {
  let width = 960;
  let quality = 74;
  let out = await sharp(buf).resize({ width, withoutEnlargement: true }).webp({ quality }).toBuffer();

  while (out.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    out = await sharp(buf).resize({ width, withoutEnlargement: true }).webp({ quality }).toBuffer();
  }
  while (out.length >= MAX_BYTES && width > 640) {
    width -= 80;
    out = await sharp(buf).resize({ width, withoutEnlargement: true }).webp({ quality: Math.max(40, quality) }).toBuffer();
  }
  if (out.length >= MAX_BYTES) {
    throw new Error(`Could not compress image under 100KB (got ${out.length} bytes)`);
  }
  const meta = await sharp(out).metadata();
  return { buffer: out, width: meta.width || width, height: meta.height || Math.round(width * 0.5625) };
}

export async function generateImageForPlanItem(item) {
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`STRICT VIOLATION: Refusing image generation for non-transactional item ${item.slug}`);
  }

  const outFile = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outFile) && fs.statSync(outFile).size < MAX_BYTES && fs.statSync(outFile).size > 2000) {
    const meta = await sharp(outFile).metadata();
    return {
      slug: item.slug,
      imagePath: `/images/articles/${item.slug}.webp`,
      bytes: fs.statSync(outFile).size,
      width: meta.width || 960,
      height: meta.height || 540,
      cached: true,
    };
  }

  ensureUsedLoaded();
  const idx = nextPromptIdx++;
  const angle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(idx * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(idx * 5 + 2) % SETTINGS.length];
  const palette = PALETTES[(idx * 7 + 3) % PALETTES.length];

  const prompt = `${item.uniqueVisualBrief}. Setting: ${setting}. Camera: ${angle}. Lighting: ${lighting}. Color palette: ${palette}.`;

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-prf-token": TOKEN,
    },
    body: JSON.stringify({ slug: item.slug, prompt, size: "landscape" }),
  });

  const data = await res.json();
  if (!res.ok || !data.ok || !data.b64_json) {
    throw new Error(`Image API error for ${item.slug}: ${data.error || res.status}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const { buffer, width, height } = await compressToUnder100KB(rawBuf);
  fs.writeFileSync(outFile, buffer);

  appendUsedPrompt({
    slug: item.slug,
    subject: item.uniqueVisualBrief,
    setting,
    angle,
    lighting,
    palette,
    bytes: buffer.length,
    createdAt: new Date().toISOString(),
  });

  return {
    slug: item.slug,
    imagePath: `/images/articles/${item.slug}.webp`,
    bytes: buffer.length,
    width,
    height,
    cached: false,
  };
}

// CLI mode: node scripts/generate-image.mjs --slug <slug>
if (process.argv[1] && process.argv[1].endsWith("generate-image.mjs")) {
  const slugIdx = process.argv.indexOf("--slug");
  if (slugIdx === -1 || !process.argv[slugIdx + 1]) {
    console.error("Usage: node scripts/generate-image.mjs --slug <slug>");
    process.exit(1);
  }
  const slug = process.argv[slugIdx + 1];
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const item = plan.find((p) => p.slug === slug);
  if (!item) {
    console.error(`Slug not found in seo-plan.json: ${slug}`);
    process.exit(1);
  }
  generateImageForPlanItem(item)
    .then((r) => console.log("Image ready:", r))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
