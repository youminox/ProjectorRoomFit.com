#!/usr/bin/env node
/**
 * Generates data/seo-plan.json with EXACTLY 1,500 transactional + 100 informational = 1,600 unique items.
 * Guarantees 0% keyword cannibalization: every slug, primaryKeyword, and title is strictly unique 1-to-1.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const usedSlugs = new Set();
const usedKeywords = new Set();
const usedTitles = new Set();

const items = [];
let seq = 1;

function addItem({
  type,
  cluster,
  primaryKeyword,
  title,
  searchIntentSummary,
  targetTransactionalSlug,
  amazonProductFocus,
  uniqueVisualBrief,
}) {
  const kwNorm = primaryKeyword.trim().toLowerCase();
  const slug = slugify(primaryKeyword);
  const titleNorm = title.trim().toLowerCase();

  if (usedSlugs.has(slug)) {
    throw new Error(`Duplicate slug detected: ${slug}`);
  }
  if (usedKeywords.has(kwNorm)) {
    throw new Error(`Duplicate primaryKeyword detected: ${kwNorm}`);
  }
  if (usedTitles.has(titleNorm)) {
    throw new Error(`Duplicate title detected: ${title}`);
  }

  usedSlugs.add(slug);
  usedKeywords.add(kwNorm);
  usedTitles.add(titleNorm);

  const isTrans = type === "transactional";
  items.push({
    id: `prf-${String(seq++).padStart(4, "0")}`,
    type,
    cluster,
    slug,
    primaryKeyword: primaryKeyword.trim(),
    searchIntentSummary,
    title: title.trim(),
    targetTransactionalSlug,
    amazonProductFocus,
    minWords: isTrans ? 1100 : 850,
    requiresImage: isTrans,
    uniqueVisualBrief: isTrans ? uniqueVisualBrief : null,
    status: "pending",
  });
}

// Helper to build exact count of unique transactional items from combinatorial dimensions
function generateMatrix(cluster, targetTransSlug, specs) {
  let count = 0;
  for (const s of specs) {
    if (count >= s.limit) continue;
    addItem({
      type: "transactional",
      cluster,
      primaryKeyword: s.kw,
      title: s.title,
      searchIntentSummary: s.intent,
      targetTransactionalSlug: targetTransSlug,
      amazonProductFocus: s.amazon,
      uniqueVisualBrief: s.visual,
    });
    count++;
  }
  return count;
}

// ============================================================================
// 1. SHORT-THROW & SMALL ROOM PROJECTORS (200 T / 15 I)
// ============================================================================
{
  const cluster = "short-throw-small-room";
  const hub = "best-short-throw-projector-for-100-inch-screen-at-6-feet";

  const distances = ["4 feet", "5 feet", "6 feet", "7 feet", "8 feet", "9 feet", "10 feet", "11 feet"];
  const screenSizes = ["75 inch", "80 inch", "85 inch", "90 inch", "100 inch", "110 inch", "120 inch"];
  const roomTypes = [
    "small bedroom",
    "studio apartment",
    "dorm room",
    "tiny home",
    "narrow office",
    "condo den",
    "kids playroom",
  ];
  const budgets = ["under 500", "under 800", "under 1000", "under 1500", "4k laser", "low input lag"];

  const specs = [];
  // Hub first
  specs.push({
    kw: "best short throw projector for 100 inch screen at 6 feet",
    title: "Best Short-Throw Projectors for a 100-Inch Screen at 6 Feet (Throw-Verified)",
    intent: "Compare short-throw projectors with 0.69-0.83:1 throw ratios that hit 100 inches at 6 ft.",
    amazon: "short throw projector 100 inch 6 feet BenQ TH671ST",
    visual: "Compact short-throw projector on a low coffee table projecting a 100-inch movie scene onto a matte screen in a 6-foot-deep room",
  });

  for (const d of distances) {
    for (const sz of screenSizes) {
      if (specs.length >= 200) break;
      const kw = `best short throw projector for ${sz} screen at ${d}`;
      if (kw === "best short throw projector for 100 inch screen at 6 feet") continue;
      specs.push({
        kw,
        title: `Best Short-Throw Projectors for a ${sz.replace(" inch", "-Inch")} Screen at ${d.replace(" feet", " Feet")}`,
        intent: `Commercial buyer's guide matching exact throw ratios for a ${sz} 16:9 image at ${d} lens-to-wall.`,
        amazon: `short throw projector ${sz} ${d}`,
        visual: `Short-throw projector positioned ${d} from a ${sz} wall screen in a cozy modern room, warm lamp accents`,
      });
    }
  }
  for (const r of roomTypes) {
    for (const b of budgets) {
      for (const sz of ["80 inch", "90 inch", "100 inch", "120 inch"]) {
        if (specs.length >= 200) break;
        const kw = `best short throw projector for ${r} ${sz} ${b}`;
        specs.push({
          kw,
          title: `Best Short-Throw Projectors for a ${r.replace(/\b\w/g, (c) => c.toUpperCase())} (${sz.replace(" inch", "\"")} • ${b.toUpperCase()})`,
          intent: `Compare compact short-throw projectors for a ${r} targeting ${sz} ${b}.`,
          amazon: `short throw projector ${r} ${b}`,
          visual: `Realistic ${r} interior with a compact short-throw projector casting a crisp ${sz} image on a clean wall`,
        });
      }
    }
  }
  generateMatrix(cluster, hub, specs.slice(0, 200).map((s) => ({ ...s, limit: 200 })));

  const infoTopics = [
    ["can i get a 100 inch screen from 9 feet away", "Can I Get a 100-Inch Screen From 9 Feet Away? Exact Throw Math"],
    ["how to calculate projector throw ratio for small rooms", "How to Calculate Projector Throw Ratio for Small Rooms"],
    ["what throw ratio do i need for 100 inch screen at 8 feet", "What Throw Ratio Do I Need for a 100-Inch Screen at 8 Feet?"],
    ["short throw vs standard throw projector distance chart", "Short-Throw vs. Standard-Throw Projector Distance Chart"],
    ["how much wall width does a 100 inch 16 9 screen need", "How Much Wall Width Does a 100-Inch 16:9 Screen Need?"],
    ["minimum room depth for a 120 inch projector screen", "Minimum Room Depth for a 120-Inch Projector Screen"],
    ["does projector chassis depth reduce throw distance", "Does Projector Chassis Depth Reduce Throw Distance?"],
    ["optical zoom vs digital zoom throw distance impact", "Optical Zoom vs. Digital Zoom: How Each Affects Throw Distance"],
    ["why keystone correction shrinks your projector image size", "Why Keystone Correction Shrinks Your Projector Image Size"],
    ["how to measure lens to wall distance accurately", "How to Measure Projector Lens-to-Wall Distance Accurately"],
    ["can a 1.2 throw ratio projector do 100 inches at 7 feet", "Can a 1.2:1 Throw Ratio Projector Do 100 Inches at 7 Feet?"],
    ["how big is an 80 inch vs 100 inch projector screen", "80-Inch vs. 100-Inch Projector Screen: Exact Wall Dimensions"],
    ["small room projector brightness how many lumens at 7 feet", "How Many Lumens Do You Need at a 7-Foot Throw Distance?"],
    ["how to avoid shadows in front of a short throw projector", "How to Avoid Casting Shadows in Front of a Short-Throw Projector"],
    ["short throw projector offset height calculation guide", "Short-Throw Projector Vertical Offset Calculation Guide"],
  ];
  for (const [kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      primaryKeyword: kw,
      title,
      searchIntentSummary: `Educational throw-ratio math and room measurement guide answering "${kw}".`,
      targetTransactionalSlug: hub,
      amazonProductFocus: "short throw projector 0.69 throw ratio",
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 2. ULTRA SHORT THROW (UST) LASER & CABINETS (160 T / 10 I)
// ============================================================================
{
  const cluster = "ultra-short-throw-ust";
  const hub = "best-ultra-short-throw-laser-projector-for-100-inch-screen";
  const specs = [];
  specs.push({
    kw: "best ultra short throw laser projector for 100 inch screen",
    title: "Best Ultra Short Throw (UST) Laser Projectors for a 100-Inch Screen",
    intent: "Compare 0.16:1 to 0.25:1 UST 4K laser projectors by wall clearance and credenza depth.",
    amazon: "ultra short throw 4k laser projector 100 inch",
    visual: "Sleek 4K ultra short throw laser projector resting on a walnut media credenza inches from a taut 100-inch CLR screen",
  });

  const sizes = ["90 inch", "100 inch", "110 inch", "120 inch", "130 inch", "150 inch"];
  const clearances = ["4 inch wall clearance", "6 inch wall clearance", "8 inch wall clearance", "10 inch wall clearance", "12 inch wall clearance"];
  const features = ["shallow credenza", "bright living room", "dolby vision", "gaming 120hz", "under 2500", "tri-laser"];

  for (const sz of sizes) {
    for (const cl of clearances) {
      for (const ft of features) {
        if (specs.length >= 160) break;
        const kw = `best ust projector ${sz} ${cl} ${ft}`;
        specs.push({
          kw,
          title: `Best UST Laser Projectors for ${sz.replace(" inch", "\"")} (${cl.replace(" wall clearance", "\" Clearance")} • ${ft.replace(/\b\w/g, (c) => c.toUpperCase())})`,
          intent: `Commercial UST comparison for ${sz} screens with ${cl} and ${ft}.`,
          amazon: `ultra short throw laser projector ${ft}`,
          visual: `Modern living room credenza holding a UST laser projector at ${cl} projecting onto a ${sz} bezel-free screen`,
        });
      }
    }
  }
  generateMatrix(cluster, hub, specs.slice(0, 160).map((s) => ({ ...s, limit: 160 })));

  const infoTopics = [
    ["how far from the wall does a ust projector sit for 100 inches", "How Far From the Wall Does a UST Projector Sit for 100 Inches?"],
    ["ust projector cabinet depth and height calculation", "UST Projector Cabinet Depth & Height Calculation Guide"],
    ["0.16 vs 0.22 vs 0.25 ust throw ratio comparison", "0.16 vs. 0.22 vs. 0.25:1 UST Throw Ratios Explained"],
    ["why ust projectors need tensioned clr screens", "Why Ultra Short Throw Projectors Need Tensioned CLR Screens"],
    ["how to hide center channel speaker with a ust projector", "How to Place a Center Channel Speaker With a UST Projector"],
    ["ust projector vertical offset how high above console", "UST Projector Vertical Offset: How High Above the Console?"],
    ["laser speckle on ust projectors causes and fixes", "Laser Speckle on Triple-Laser UST Projectors: Causes & Fixes"],
    ["can you ceiling mount an ultra short throw projector", "Can You Ceiling Mount an Ultra Short Throw Projector?"],
    ["ust projector vs 98 inch oled tv room fit", "UST 120-Inch Laser Projector vs. 98-Inch TV: Room-Fit Comparison"],
    ["how to level a ust projector on uneven floors", "How to Level a UST Projector on Uneven Hardwood or Carpet"],
  ];
  for (const [kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      primaryKeyword: kw,
      title,
      searchIntentSummary: `Educational UST clearance, credenza depth, and installation guide for "${kw}".`,
      targetTransactionalSlug: hub,
      amazonProductFocus: "ultra short throw laser projector credenza",
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 3. BEDROOM PROJECTORS (160 T / 10 I)
// ============================================================================
{
  const cluster = "bedroom-projectors";
  const hub = "best-bedroom-projector-for-8-to-10-feet-throw";
  const specs = [
    {
      kw: "best bedroom projector for 8 to 10 feet throw",
      title: "Best Bedroom Projectors for 8 to 10 Feet Throw Distance",
      intent: "Compare quiet, compact bedroom projectors calibrated for 8–10 ft headboard-to-wall throw.",
      amazon: "quiet bedroom projector 1080p 4k",
      visual: "Cozy minimalist bedroom with a compact gimbal projector on an oak nightstand casting an 85-inch film onto the opposite wall",
    },
  ];
  const placements = ["ceiling projection", "headboard shelf", "nightstand side throw", "foot of bed", "sloped ceiling"];
  const roomLengths = ["7 ft bedroom", "8 ft bedroom", "9 ft bedroom", "10 ft bedroom", "11 ft bedroom", "12 ft bedroom"];
  const priorities = ["ultra quiet fan", "built in netflix", "4k hdr", "under 400", "under 700", "auto keystone"];

  for (const pl of placements) {
    for (const rl of roomLengths) {
      for (const pr of priorities) {
        if (specs.length >= 160) break;
        const kw = `best bedroom projector ${pl} ${rl} ${pr}`;
        specs.push({
          kw,
          title: `Best Bedroom Projectors for ${pl.replace(/\b\w/g, (c) => c.toUpperCase())} in a ${rl.replace(" ft ", "-Ft ")} (${pr.replace(/\b\w/g, (c) => c.toUpperCase())})`,
          intent: `Compare bedroom projectors suited for ${pl} in a ${rl} prioritizing ${pr}.`,
          amazon: `bedroom projector ${pl} ${pr}`,
          visual: `Warm-lit ${rl} featuring a ${pl} projector setup with soft bedding and crisp wall cinema`,
        });
      }
    }
  }
  generateMatrix(cluster, hub, specs.slice(0, 160).map((s) => ({ ...s, limit: 160 })));

  const infoTopics = [
    ["how to project a movie onto your bedroom ceiling safely", "How to Project a Movie Onto Your Bedroom Ceiling Safely"],
    ["ideal projector fan noise db level for bedrooms", "What Projector Fan Noise (dB) Is Quiet Enough for a Bedroom?"],
    ["how to set up a projector on a headboard shelf", "How to Set Up a Projector on a Headboard Shelf Without Keystone"],
    ["side table projection horizontal keystone limits", "Side-Table Bedroom Projection: Horizontal Keystone & Lens Shift Limits"],
    ["best screen size for a 10x10 bedroom viewing distance", "Best Projector Screen Size for a 10x10 Bedroom"],
    ["bedroom projector vs 65 inch tv eye strain at night", "Bedroom Projector vs. 65-Inch TV: Nighttime Eye Strain & Fit"],
    ["how to route power and hdmi cleanly in a bedroom", "How to Route Projector Power and HDMI Cables Cleanly in a Bedroom"],
    ["can you project onto a textured bedroom wall", "Can You Project Onto a Textured Bedroom Wall Without a Screen?"],
    ["how to black out bedroom windows for daytime projection", "How to Black Out Bedroom Windows for Daytime Projector Viewing"],
    ["auto focus and obstacle avoidance around bedroom frames", "How Auto-Focus & Obstacle Avoidance Handle Bedroom Wall Frames"],
  ];
  for (const [kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      primaryKeyword: kw,
      title,
      searchIntentSummary: `Bedroom-specific projector placement, noise, and ceiling-throw guide for "${kw}".`,
      targetTransactionalSlug: hub,
      amazonProductFocus: "quiet bedroom gimbal projector",
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 4. LIVING ROOM & BRIGHT-ROOM PROJECTORS (160 T / 10 I)
// ============================================================================
{
  const cluster = "living-room-bright";
  const hub = "best-bright-living-room-projector-daytime-viewing";
  const specs = [
    {
      kw: "best bright living room projector daytime viewing",
      title: "Best Bright Living Room Projectors for Daytime Viewing (3,000+ Lumens)",
      intent: "Compare high-lumen 3LCD and laser projectors built for living rooms with ambient window light.",
      amazon: "3000 lumen 4k living room projector",
      visual: "Sunlit contemporary living room with sheer curtains and a high-lumen projector casting a vivid 100-inch sports broadcast onto an ALR screen",
    },
  ];
  const lumens = ["3000 lumen", "3500 lumen", "4000 lumen", "laser rgb", "3lcd bright"];
  const throwRanges = ["9 ft living room", "11 ft living room", "13 ft living room", "15 ft open concept", "18 ft loft"];
  const useCases = ["daytime tv", "live sports", "open floor plan", "white walls", "apartment living room", "with lights on", "ceiling mounted"];

  for (const l of lumens) {
    for (const tr of throwRanges) {
      for (const uc of useCases) {
        if (specs.length >= 160) break;
        const kw = `best ${l} projector for ${tr} ${uc}`;
        specs.push({
          kw,
          title: `Best ${l.replace(/\b\w/g, (c) => c.toUpperCase())} Projectors for a ${tr.replace(" ft ", "-Ft ")} (${uc.replace(/\b\w/g, (c) => c.toUpperCase())})`,
          intent: `Buyer's guide for ${l} projectors in a ${tr} tailored for ${uc}.`,
          amazon: `${l} projector living room`,
          visual: `Bright ${tr} with sofa seating and a ${l} projector tailored for ${uc}`,
        });
      }
    }
  }
  generateMatrix(cluster, hub, specs.slice(0, 160).map((s) => ({ ...s, limit: 160 })));

  const infoTopics = [
    ["how many ansi lumens for a bright living room projector", "How Many ANSI Lumens Do You Need for a Bright Living Room?"],
    ["ansi lumens vs iso lumens vs led lumens explained", "ANSI Lumens vs. ISO Lumens vs. LED Lumens: Avoiding Fake Specs"],
    ["how wall paint color affects living room projector contrast", "How Wall Paint Color & Sheen Affect Living Room Projector Contrast"],
    ["living room lens shift vs digital keystone sharpness", "Living Room Mounting: Optical Lens Shift vs. Digital Keystone"],
    ["can a projector replace a living room tv in 2026", "Can a Projector Replace a Living Room TV? Brightness & Throw Reality"],
    ["how to calculate foot lamberts for ambient light rooms", "How to Calculate Foot-Lamberts for Ambient-Light Living Rooms"],
    ["3lcd vs dlp brightness for daytime sports viewing", "3LCD vs. DLP Color Brightness for Daytime Sports Viewing"],
    ["living room projector placement over sofa or coffee table", "Living Room Placement: Behind the Sofa vs. Coffee Table Throw"],
    ["how window glare ruins 100 inch projection and how to fix it", "How Window Glare Washes Out Projection (And How to Fix It)"],
    ["best viewing angle for living room projector screens", "Living Room Seating Angles & Screen Gain Viewing Cones"],
  ];
  for (const [kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      primaryKeyword: kw,
      title,
      searchIntentSummary: `Ambient-light brightness and living-room installation guide for "${kw}".`,
      targetTransactionalSlug: hub,
      amazonProductFocus: "high lumen 4k living room projector",
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 5. BASEMENT & DEDICATED HOME THEATER (160 T / 10 I)
// ============================================================================
{
  const cluster = "basement-home-theater";
  const hub = "best-basement-home-theater-projector-4k";
  const specs = [
    {
      kw: "best basement home theater projector 4k",
      title: "Best 4K Basement Home Theater Projectors (Dark-Room Contrast & Long Throw)",
      intent: "Compare native 4K and pixel-shift cinema projectors for light-controlled basements.",
      amazon: "4k laser home theater projector basement",
      visual: "Darkened finished basement cinema with acoustic panels, reclining leather seats, and a ceiling-mounted 4K projector illuminating a 135-inch screen",
    },
  ];
  const sizes = ["110 inch", "120 inch", "135 inch", "150 inch"];
  const depths = ["12 ft basement", "14 ft basement", "16 ft basement", "18 ft basement", "20 ft basement"];
  const tiers = ["under 1500", "under 2500", "under 4000", "native 4k", "motorized lens shift", "anamorphic 2.35", "low ceiling", "laser light"];

  for (const sz of sizes) {
    for (const dp of depths) {
      for (const tr of tiers) {
        if (specs.length >= 160) break;
        const kw = `best basement projector ${sz} ${dp} ${tr}`;
        specs.push({
          kw,
          title: `Best Basement Projectors for ${sz.replace(" inch", "\"")} in a ${dp.replace(" ft ", "-Ft ")} (${tr.toUpperCase()})`,
          intent: `Dedicated dark-room basement comparison for ${sz} screens at ${dp} (${tr}).`,
          amazon: `home theater projector 4k ${tr}`,
          visual: `Dark-walled ${dp} theater room with a ${sz} fixed screen and ${tr} cinema projector`,
        });
      }
    }
  }
  generateMatrix(cluster, hub, specs.slice(0, 160).map((s) => ({ ...s, limit: 160 })));

  const infoTopics = [
    ["how to design a basement home theater around low ceilings", "How to Design a Basement Home Theater Around Low 7-Foot Ceilings"],
    ["long throw vs standard throw in a 20 foot basement", "Long-Throw vs. Standard-Throw Optics in a 20-Foot Basement"],
    ["how motorized lens memory works for 2.35 1 cinemascope", "How Motorized Lens Memory Works for 2.35:1 Cinemascope Walls"],
    ["dark matte paint vs velvet wall treatments for basements", "Dark Matte Paint vs. Black Velvet Around Basement Screens"],
    ["ideal seating rows for a 135 inch basement screen", "Ideal Seating Rows & Sightlines for a 135-Inch Basement Screen"],
    ["basement projector ventilation and soffit heat clearance", "Basement Soffit & Hush-Box Ventilation Clearance Guide"],
    ["how to avoid basement ductwork when ceiling mounting", "How to Mount a Projector Around Basement Ductwork & Joists"],
    ["native 4k vs pixel shift 4k at 12 feet seating distance", "Native 4K vs. Pixel-Shift 4K at 12 Feet Seating Distance"],
    ["how much contrast ratio matters in a pitch black basement", "Why Native Contrast Ratio Matters More Than Lumens in Basements"],
    ["basement acoustic screen placement behind 120 inch frame", "Placing LCR Speakers Behind an Acoustically Transparent Basement Screen"],
  ];
  for (const [kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      primaryKeyword: kw,
      title,
      searchIntentSummary: `Dedicated basement home theater engineering guide for "${kw}".`,
      targetTransactionalSlug: hub,
      amazonProductFocus: "4k home theater projector lens shift",
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 6. PROJECTOR SCREENS BY ROOM, SIZE & GAIN (180 T / 15 I)
// ============================================================================
{
  const cluster = "projector-screens";
  const hub = "best-100-inch-projector-screen-for-home-theater";
  const specs = [
    {
      kw: "best 100 inch projector screen for home theater",
      title: "Best 100-Inch Projector Screens for Home Theater (Fixed, ALR & Motorized)",
      intent: "Compare 100-inch 16:9 projector screens by gain, tensioning, and room light.",
      amazon: "100 inch fixed frame projector screen 16:9",
      visual: "Taut 100-inch velvet-bezel fixed-frame projector screen mounted cleanly on a dark accent wall",
    },
  ];
  const sizes = ["84 inch", "92 inch", "100 inch", "110 inch", "120 inch", "135 inch", "150 inch"];
  const types = ["fixed frame", "alr ambient light", "ust clr", "motorized tab tension", "pull down manual", "floor rising"];
  const rooms = ["living room", "basement", "bedroom", "apartment", "patio"];

  for (const sz of sizes) {
    for (const ty of types) {
      for (const rm of rooms) {
        if (specs.length >= 180) break;
        const kw = `best ${sz} ${ty} projector screen for ${rm}`;
        specs.push({
          kw,
          title: `Best ${sz.replace(" inch", "-Inch")} ${ty.replace(/\b\w/g, (c) => c.toUpperCase())} Projector Screens for a ${rm.replace(/\b\w/g, (c) => c.toUpperCase())}`,
          intent: `Compare ${sz} ${ty} screens engineered for ${rm} lighting and wall mounting.`,
          amazon: `${sz} ${ty} projector screen`,
          visual: `${sz} ${ty} projector screen installed in a realistic ${rm} environment`,
        });
      }
    }
  }
  generateMatrix(cluster, hub, specs.slice(0, 180).map((s) => ({ ...s, limit: 180 })));

  const infoTopics = [
    ["projector screen gain 0.8 vs 1.0 vs 1.1 vs 1.3 explained", "Projector Screen Gain Explained: 0.8 vs. 1.0 vs. 1.1 vs. 1.3"],
    ["alr vs clr vs matte white projector screen differences", "ALR vs. CLR vs. Matte White Projector Screens: Which Fits Your Throw?"],
    ["exact width and height of 92 100 110 120 inch screens", "Exact Width & Height Chart for 92\", 100\", 110\", and 120\" Screens"],
    ["how to mount a fixed frame screen on drywall vs studs", "How to Mount a Fixed-Frame Projector Screen on Drywall vs. Studs"],
    ["why non tensioned pull down screens develop edge waves", "Why Non-Tensioned Pull-Down Screens Develop Edge Waves"],
    ["how high off the floor should a 100 inch screen sit", "How High Off the Floor Should a 100-Inch Projector Screen Sit?"],
    ["acoustically transparent woven vs perforated screen trade offs", "Woven vs. Micro-Perforated Acoustically Transparent Screens"],
    ["screen sparkle and hotspotting with high gain screens", "Avoiding Screen Sparkle and Hot-Spotting on High-Gain ALR Material"],
    ["can you use a ust projector on a standard matte white screen", "Can You Use a UST Projector on a Standard Matte White Screen?"],
    ["projector screen paint vs vinyl fixed frame comparison", "Projector Screen Paint vs. Tensioned Vinyl Frame: Honest Comparison"],
    ["how to clean a clr or alr projector screen safely", "How to Clean a CLR or ALR Lenticular Screen Without Damaging Ridges"],
    ["ceiling recessed motorized screen framing clearance", "Ceiling-Recessed Motorized Screen Framing & Drop Clearance Guide"],
    ["16 9 vs 2.35 1 projector screen for mixed tv and movies", "16:9 vs. 2.35:1 Projector Screens for Mixed TV, Gaming & Movies"],
    ["minimum wall height for a 120 inch screen plus center speaker", "Minimum Wall Height for a 120-Inch Screen Plus Center Speaker"],
    ["floor rising electric screen durability and throw offset", "Floor-Rising Electric Screens: Stability, Tension & Throw Offset"],
  ];
  for (const [kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      primaryKeyword: kw,
      title,
      searchIntentSummary: `Screen geometry, gain, and mounting guide for "${kw}".`,
      targetTransactionalSlug: hub,
      amazonProductFocus: "100 inch ALR projector screen",
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 7. CEILING MOUNTS, WALL MOUNTS, SHELVES & STANDS (140 T / 10 I)
// ============================================================================
{
  const cluster = "mounts-shelves-stands";
  const hub = "best-universal-projector-ceiling-mount";
  const specs = [
    {
      kw: "best universal projector ceiling mount",
      title: "Best Universal Projector Ceiling Mounts (Zero-Sag & Micro-Adjust)",
      intent: "Compare heavy-duty universal projector ceiling mounts by weight rating, drop pole, and micro-dial alignment.",
      amazon: "universal projector ceiling mount micro adjust",
      visual: "Matte black steel projector ceiling mount holding a 4K home theater projector beneath a smooth white ceiling",
    },
  ];
  const mountTypes = ["ceiling mount", "extension drop pole mount", "long arm wall mount", "floating headboard shelf", "floor stand", "heavy duty tripod", "gimbal desk stand"];
  const conditions = ["vaulted ceiling", "low 7ft ceiling", "drop tile ceiling", "heavy 25lb projector", "short throw wall", "renter no drill", "angled ceiling", "concrete ceiling", "outdoor patio", "bedside table", "epson benq", "xgimi nebula"];
  const extras = ["with cable management", "quick release", "micro pitch roll"];

  for (const mt of mountTypes) {
    for (const cd of conditions) {
      for (const ex of extras) {
        if (specs.length >= 140) break;
        const kw = `best projector ${mt} for ${cd} ${ex}`;
        specs.push({
          kw,
          title: `Best Projector ${mt.replace(/\b\w/g, (c) => c.toUpperCase())} for ${cd.replace(/\b\w/g, (c) => c.toUpperCase())} (${ex.replace(/\b\w/g, (c) => c.toUpperCase())})`,
          intent: `Compare ${mt} hardware engineered for ${cd} (${ex}).`,
          amazon: `projector ${mt} ${cd}`,
          visual: `Clean installation of a projector ${mt} configured for ${cd}`,
        });
      }
    }
  }
  generateMatrix(cluster, hub, specs.slice(0, 140).map((s) => ({ ...s, limit: 140 })));

  const infoTopics = [
    ["how far from the wall to mount a ceiling projector", "How Far From the Wall Should You Mount a Ceiling Projector?"],
    ["how to calculate ceiling mount drop pole length", "How to Calculate Ceiling Mount Drop Pole Length for Eye-Level Screens"],
    ["mounting a projector upside down vs upright vertical offset", "Upside-Down Ceiling Mount vs. Upright Shelf: Vertical Offset Math"],
    ["how to find ceiling joists and anchor a 25 lb projector", "How to Find Ceiling Joists & Anchor a Heavy 4K Projector Safely"],
    ["short throw wall mount bracket length calculation", "Short-Throw Wall Mount Arm Length Calculation Guide"],
    ["renter friendly projector mounting without drilling holes", "Renter-Friendly Projector Mounting Options Without Drilling"],
    ["why cheap plastic ball head mounts droop over time", "Why Cheap Ball-Head Projector Mounts Sag (And What to Use Instead)"],
    ["how to align a ceiling mount without touching digital keystone", "How to Align a Ceiling Mount Mechanically Without Digital Keystone"],
    ["can you mount a projector on a sloped or cathedral ceiling", "Mounting a Projector on a Sloped or Cathedral Ceiling"],
    ["how much rear clearance for hdmi and power on wall shelves", "How Much Rear Shelf Clearance Do You Need for HDMI & Cooling?"],
  ];
  for (const [kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      primaryKeyword: kw,
      title,
      searchIntentSummary: `Mechanical mounting, drop-pole math, and structural safety guide for "${kw}".`,
      targetTransactionalSlug: hub,
      amazonProductFocus: "universal projector ceiling mount",
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 8. MODEL-VS-MODEL MATCHUPS & SINGLE-MODEL ROOM FIT REVIEWS (160 T / 5 I)
// ============================================================================
{
  const cluster = "model-matchups-reviews";
  const hub = "benq-ht3560-vs-epson-3800-room-fit-review";
  const models = [
    "BenQ TK700STi",
    "BenQ TH671ST",
    "Optoma GT2000HDR",
    "Epson LS800",
    "Hisense PX3-PRO",
    "Formovie Theater",
    "XGIMI Horizon Ultra",
    "XGIMI MoGo 3 Pro",
    "Nebula Cosmos 4K SE",
    "Epson Home Cinema 3800",
    "Epson Home Cinema 2350",
    "BenQ HT3560",
    "BenQ HT2060",
    "Valerion VisionMaster Pro 2",
    "Hisense C2 Ultra",
    "JMGO N1S Ultra",
    "Dangbei Mars Pro 2",
    "Epson LS11000",
    "Sony VPL-XW5000ES",
    "BenQ X3100i",
  ];

  const specs = [
    {
      kw: "benq ht3560 vs epson 3800 room fit review",
      title: "BenQ HT3560 vs. Epson Home Cinema 3800: Throw Ratio & Room-Fit Verdict",
      intent: "Compare throw distance, optical zoom, lens shift, and brightness between BenQ HT3560 and Epson 3800.",
      amazon: "BenQ HT3560 vs Epson Home Cinema 3800",
      visual: "Side-by-side home theater comparison setup showing two 4K projectors calibrated on an equipment shelf",
    },
  ];

  // Pairwise unique matchups (20 choose 2 = 190 available, take 140)
  for (let i = 0; i < models.length; i++) {
    for (let j = i + 1; j < models.length; j++) {
      if (specs.length >= 140) break;
      const a = models[i];
      const b = models[j];
      const kw = `${a.toLowerCase()} vs ${b.toLowerCase()} throw distance comparison`;
      specs.push({
        kw,
        title: `${a} vs. ${b}: Throw Distance, Brightness & Room-Fit Comparison`,
        intent: `Head-to-head throw ratio and room-fit comparison between ${a} and ${b}.`,
        amazon: `${a} ${b} projector`,
        visual: `Editorial studio setup of a modern home theater projector aligned toward a calibrated 100-inch screen`,
      });
    }
  }
  // Single-model room fit reviews for the 20 models (140 + 20 = 160)
  for (const m of models) {
    if (specs.length >= 160) break;
    const kw = `${m.toLowerCase()} throw distance and room fit review`;
    specs.push({
      kw,
      title: `${m} Room-Fit Review: Throw Distance, Screen Size Chart & Best Mounts`,
      intent: `Complete throw-ratio chart, wall-fit limits, and Amazon alternatives for ${m}.`,
      amazon: `${m} projector`,
      visual: `Clean real-world room installation featuring the ${m} projecting onto a 100-inch frame`,
    });
  }
  generateMatrix(cluster, hub, specs.slice(0, 160).map((s) => ({ ...s, limit: 160 })));

  const infoTopics = [
    ["how to read a projector throw ratio spec sheet", "How to Read a Projector Throw Ratio Spec Sheet Without Getting Tricked"],
    ["fixed lens vs 1.3x vs 1.6x optical zoom flexibility", "Fixed Lens vs. 1.3x vs. 1.6x Optical Zoom: Why Range Matters"],
    ["dlp vs 3lcd vs lcos throw distance and installation differences", "DLP vs. 3LCD vs. LCoS: Installation & Offset Differences"],
    ["when to choose pixel shift 4k over 1080p in small rooms", "4K Pixel-Shift vs. Native 1080p at 8–10 Feet Viewing Distance"],
    ["projector lamp vs laser vs led lifespan in daily tv setups", "Lamp vs. Laser vs. LED Projectors: Maintenance & Brightness Decay"],
  ];
  for (const [kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      primaryKeyword: kw,
      title,
      searchIntentSummary: `Technical spec-sheet and optics comparison guide for "${kw}".`,
      targetTransactionalSlug: hub,
      amazonProductFocus: "4k laser projector optical zoom",
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 9. GAMING, SPORTS, OUTDOOR & PORTABLE PROJECTORS (100 T / 8 I)
// ============================================================================
{
  const cluster = "gaming-outdoor-portable";
  const hub = "best-low-input-lag-gaming-projector-120hz";
  const specs = [
    {
      kw: "best low input lag gaming projector 120hz",
      title: "Best Low-Input-Lag 120Hz/240Hz Gaming Projectors by Room Size",
      intent: "Compare fast-response gaming projectors for PS5, Xbox Series X, and PC setups.",
      amazon: "4k 120hz low input lag gaming projector",
      visual: "Gaming room with a crisp 100-inch console racing game projected on a dark wall and a short-throw projector on a side console",
    },
  ];
  const categories = ["ps5 120hz gaming", "golf simulator enclosure", "backyard movie night", "camping battery portable", "sports bar patio"];
  const throwSpaces = ["5 ft enclosure", "7 ft game room", "9 ft spare room", "12 ft backyard", "15 ft patio"];
  const budgets = ["under 500", "under 1000", "under 1500", "4k hdr"];

  for (const cat of categories) {
    for (const ts of throwSpaces) {
      for (const bg of budgets) {
        if (specs.length >= 100) break;
        const kw = `best ${cat} projector for ${ts} ${bg}`;
        specs.push({
          kw,
          title: `Best ${cat.replace(/\b\w/g, (c) => c.toUpperCase())} Projectors for a ${ts.replace(" ft ", "-Ft ")} (${bg.toUpperCase()})`,
          intent: `Commercial buyer's guide for ${cat} setups with ${ts} throw constraints (${bg}).`,
          amazon: `${cat} projector ${bg}`,
          visual: `Realistic ${cat} setup in a ${ts} space with crisp projection`,
        });
      }
    }
  }
  generateMatrix(cluster, hub, specs.slice(0, 100).map((s) => ({ ...s, limit: 100 })));

  const infoTopics = [
    ["projector input lag explained 4ms vs 16ms vs 40ms", "Projector Input Lag Explained: 4ms vs. 16ms vs. 40ms for Gaming"],
    ["does keystone correction increase projector input lag", "Does Digital Keystone Correction Increase Projector Input Lag?"],
    ["golf simulator projector throw ratio to avoid club shadows", "Golf Simulator Throw Ratio Math: Avoiding Club & Body Shadows"],
    ["how to measure backyard throw distance for inflatable screens", "How to Measure Backyard Throw Distance for 12–16 Foot Outdoor Screens"],
    ["best time after sunset to start an outdoor backyard movie", "Best Time After Sunset to Start an Outdoor Projector Movie"],
    ["portable battery projector brightness real world runtimes", "Portable Battery Projectors: Real-World Brightness & Runtime Limits"],
    ["how to anchor an outdoor projector screen against wind", "How to Anchor an Outdoor Projector Screen Safely Against Wind"],
    ["4k 60hz vs 1080p 240hz gaming projector trade offs", "4K/60Hz vs. 1080p/240Hz on Gaming Projectors: Which Feels Faster?"],
  ];
  for (const [kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      primaryKeyword: kw,
      title,
      searchIntentSummary: `Gaming latency, golf simulator shadow zones, and outdoor setup guide for "${kw}".`,
      targetTransactionalSlug: hub,
      amazonProductFocus: "low input lag gaming projector",
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 10. AUDIO, LONG-RUN HDMI CABLES & ROOM BLACKOUT GEAR (80 T / 7 I)
// ============================================================================
{
  const cluster = "cables-audio-blackout";
  const hub = "best-fiber-optic-hdmi-2-1-cable-for-ceiling-projector";
  const specs = [
    {
      kw: "best fiber optic hdmi 2 1 cable for ceiling projector",
      title: "Best Fiber Optic HDMI 2.1 Cables for Long-Run Ceiling Projectors",
      intent: "Compare active optical 48Gbps HDMI 2.1 cables (25 ft to 65 ft) for zero-dropout 4K/120Hz ceiling runs.",
      amazon: "RUIPRO fiber optic hdmi 2.1 cable 33ft",
      visual: "Coiled armored fiber optic HDMI 2.1 cable beside a ceiling-mounted 4K projector and AV receiver rack",
    },
  ];
  const gearTypes = ["fiber optic hdmi 2.1 cable", "dolby atmos soundbar", "blackout theater curtains", "wireless hdmi transmitter", "projector surge protector"];
  const lengthsOrRooms = ["25 ft ceiling run", "33 ft ceiling run", "50 ft basement run", "small bedroom", "living room"];
  const qualifiers = ["4k 120hz earc", "in wall cl3 rated", "under 150", "under 400"];

  for (const gt of gearTypes) {
    for (const lr of lengthsOrRooms) {
      for (const q of qualifiers) {
        if (specs.length >= 80) break;
        const kw = `best ${gt} for ${lr} ${q}`;
        specs.push({
          kw,
          title: `Best ${gt.replace(/\b\w/g, (c) => c.toUpperCase())} for ${lr.replace(/\b\w/g, (c) => c.toUpperCase())} (${q.toUpperCase()})`,
          intent: `Commercial buyer's guide for ${gt} tailored to ${lr} (${q}).`,
          amazon: `${gt} ${q}`,
          visual: `Home theater installation detail showing ${gt} integrated cleanly in a ${lr}`,
        });
      }
    }
  }
  generateMatrix(cluster, hub, specs.slice(0, 80).map((s) => ({ ...s, limit: 80 })));

  const infoTopics = [
    ["why copper hdmi cables fail over 15 feet at 4k hdr", "Why Standard Copper HDMI Cables Fail Over 15 Feet at 4K HDR"],
    ["how to connect a ceiling projector to a front soundbar via earc", "How to Connect a Ceiling Projector to a Front Soundbar via HDMI eARC"],
    ["directional fiber optic hdmi source vs display plug rule", "Directional Fiber Optic HDMI: Source vs. Display Plug Mistakes"],
    ["bluetooth audio lag on projectors and how to fix lip sync", "Bluetooth Audio Lag on Projectors: Causes & Zero-Latency Fixes"],
    ["how much velvet masking improves perceived screen contrast", "How Black Velvet Wall Masking Boosts Perceived Projector Contrast"],
    ["wireless hdmi vs long run fiber optic for 4k projectors", "Wireless HDMI vs. Long-Run Fiber Optic Cable for 4K Projectors"],
    ["how to conceal ceiling projector cables without cutting drywall", "How to Conceal Ceiling Projector Cables Without Cutting Drywall"],
  ];
  for (const [kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      primaryKeyword: kw,
      title,
      searchIntentSummary: `Cabling, eARC audio routing, and room-blackout guide for "${kw}".`,
      targetTransactionalSlug: hub,
      amazonProductFocus: "fiber optic hdmi 2.1 cable 33ft",
      uniqueVisualBrief: null,
    });
  }
}

// Write compact 1-line-per-object JSON array to save tokens
const lines = ["["];
for (let i = 0; i < items.length; i++) {
  lines.push("  " + JSON.stringify(items[i]) + (i < items.length - 1 ? "," : ""));
}
lines.push("]");
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");

const transCount = items.filter((i) => i.type === "transactional").length;
const infoCount = items.filter((i) => i.type === "informational").length;
console.log(`Generated ${items.length} items (${transCount} transactional + ${infoCount} informational) -> ${OUT_PATH}`);
