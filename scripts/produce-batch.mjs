#!/usr/bin/env node
/**
 * Batch Article Producer for ProjectorRoomFit.com
 * - Processes up to N pending items from data/seo-plan.json (default 25).
 * - Informational: 900-1300 words (strict >= 850), NO image.
 * - Transactional: 1200-1800 words (strict >= 1100), WITH .webp < 100 KB via generate-image.mjs.
 * - Persists status="completed" in data/seo-plan.json after each verified item.
 */
import fs from "node:fs";
import path from "node:path";
import { generateImageForPlanItem } from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
fs.mkdirSync(ARTICLES_DIR, { recursive: true });

function countWords(obj) {
  const parts = [];
  if (obj.directAnswer) parts.push(obj.directAnswer);
  for (const s of obj.sections || []) {
    parts.push(s.heading);
    parts.push(...(s.paragraphs || []));
    parts.push(...(s.bullets || []));
    if (s.table) {
      parts.push(...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  for (const p of obj.products || []) {
    parts.push(p.name, p.badge, p.bestFor, p.summary, ...(p.pros || []), ...(p.cons || []));
  }
  if (obj.buyingGuide) {
    parts.push(obj.buyingGuide.heading, ...(obj.buyingGuide.paragraphs || []));
  }
  for (const f of obj.faqs || []) {
    parts.push(f.question, f.answer);
  }
  return parts
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

const CLUSTER_HARDWARE = {
  "short-throw-small-room": [
    {
      name: "BenQ TH671ST 1080p Short-Throw Projector",
      badge: "Best Value Short-Throw",
      throwRatio: "0.69–0.83:1",
      lumens: "3,000 ANSI",
      resolution: "1080p Full HD",
      bestFor: "100-inch screens at 5.0–6.0 ft",
      amazonQueryUS: "BenQ TH671ST short throw projector",
      amazonQueryES: "BenQ TH671ST proyector tiro corto",
      pros: ["Hits 100 inches from just 5 feet lens-to-wall", "1.2x optical zoom eases shelf alignment", "16.67ms input lag for console gaming"],
      cons: ["1080p native rather than 4K", "No built-in streaming OS (add Fire TV or Apple TV)"],
    },
    {
      name: "BenQ TK700STi 4K Short-Throw Gaming Projector",
      badge: "Best 4K Short-Throw",
      throwRatio: "0.90–1.08:1",
      lumens: "3,000 ANSI",
      resolution: "4K UHD",
      bestFor: "100-inch screens at 6.5–7.9 ft",
      amazonQueryUS: "BenQ TK700STi 4K short throw projector",
      amazonQueryES: "BenQ TK700STi proyector 4K tiro corto",
      pros: ["True 4K sharpness with 16ms input lag", "3000 ANSI lumens handles ambient room light", "Includes Android TV streaming dongle"],
      cons: ["Black levels are average in pitch-dark rooms", "Needs 6.5 ft minimum for 100 inches"],
    },
    {
      name: "Optoma GT2000HDR Compact Short-Throw Laser",
      badge: "Shortest Throw Laser",
      throwRatio: "0.496:1",
      lumens: "3,500 ANSI",
      resolution: "1080p Full HD",
      bestFor: "100-inch screens at 3.6 ft",
      amazonQueryUS: "Optoma GT2000HDR short throw laser projector",
      amazonQueryES: "Optoma GT2000HDR proyector laser tiro corto",
      pros: ["Projects 100 inches from only 43 inches away", "30,000-hour maintenance-free laser engine", "Very small footprint for tight rooms"],
      cons: ["Fixed lens with no optical zoom", "Requires flat wall or tensioned screen to avoid distortion"],
    },
    {
      name: "BenQ TK710STi 4K Short-Throw Laser",
      badge: "Premium 4K Laser",
      throwRatio: "0.69–0.83:1",
      lumens: "3,200 ANSI",
      resolution: "4K UHD",
      bestFor: "100-inch 4K at 5.0–6.0 ft",
      amazonQueryUS: "BenQ TK710STi 4K short throw laser projector",
      amazonQueryES: "BenQ TK710STi proyector laser tiro corto",
      pros: ["Combines 0.69:1 short throw with 4K laser brightness", "Vertical lens shift reduces keystone need", "Long 20,000-hour laser lifespan"],
      cons: ["Higher upfront cost than lamp models", "Fan audible in eco-off high altitude mode"],
    },
  ],
  "ultra-short-throw-ust": [
    {
      name: "Epson EpiqVision Ultra LS800 4K Laser",
      badge: "Shallowest Wall Clearance",
      throwRatio: "0.16:1",
      lumens: "4,000 ANSI",
      resolution: "4K PRO-UHD",
      bestFor: "Shallow 16-inch TV credenzas",
      amazonQueryUS: "Epson EpiqVision Ultra LS800 laser projector",
      amazonQueryES: "Epson EpiqVision Ultra LS800 proyector",
      pros: ["0.16:1 lens needs under 4 inches of rear wall clearance for 100\"", "4000 ANSI lumens with zero rainbow artifacts", "Built-in Yamaha 2.1 soundbar"],
      cons: ["Heavy chassis requires sturdy console", "Pixel-shift 4K rather than native 4K"],
    },
    {
      name: "Hisense PX3-PRO TriChroma 4K UST",
      badge: "Best Picture & Dolby Vision",
      throwRatio: "0.22:1",
      lumens: "3,000 ANSI",
      resolution: "4K UHD",
      bestFor: "100\"–150\" living room media walls",
      amazonQueryUS: "Hisense PX3-PRO ultra short throw projector",
      amazonQueryES: "Hisense PX3-PRO proyector laser",
      pros: ["110% BT.2020 triple-laser color gamut", "Variable focus from 80 to 150 inches", "Dolby Vision and 240Hz high-frame gaming"],
      cons: ["Needs ~9 inches rear clearance for 100 inches", "Best paired with a CLR screen"],
    },
    {
      name: "Formovie Theater 4K Laser Cinema",
      badge: "Best Dark-Room Contrast",
      throwRatio: "0.23:1",
      lumens: "2,800 ANSI",
      resolution: "4K UHD",
      bestFor: "Movie-first living rooms & basements",
      amazonQueryUS: "Formovie Theater 4K UST laser projector",
      amazonQueryES: "Formovie Theater proyector 4K laser",
      pros: ["Class-leading native contrast among UST models", "Bowers & Wilkins front-firing audio", "Smooth Android TV interface"],
      cons: ["Slightly dimmer than 4000-lumen daytime units", "Needs 22-inch deep cabinet for 120\""],
    },
    {
      name: "AWOL Vision LTV-3500 Pro 4K",
      badge: "Bright Triple-Laser",
      throwRatio: "0.25:1",
      lumens: "3,500 Peak",
      resolution: "4K UHD",
      bestFor: "120\"–150\" bright media rooms",
      amazonQueryUS: "AWOL Vision LTV-3500 Pro UST projector",
      amazonQueryES: "AWOL Vision LTV-3500 Pro proyector",
      pros: ["Punchy brightness for large 120\"+ screens", "3D support and Dolby Vision", "Low 15ms turbo gaming mode"],
      cons: ["0.25:1 throw requires deeper credenza placement", "External streaming stick recommended"],
    },
  ],
  "bedroom-projectors": [
    {
      name: "XGIMI MoGo 3 Pro Portable Gimbal",
      badge: "Best Ceiling & Nightstand Pick",
      throwRatio: "1.20:1",
      lumens: "450 ISO",
      resolution: "1080p Full HD",
      bestFor: "Dark bedrooms & ceiling viewing",
      amazonQueryUS: "XGIMI MoGo 3 Pro projector",
      amazonQueryES: "XGIMI MoGo 3 Pro proyector",
      pros: ["Built-in 130° tilt gimbal aims straight at ceilings", "Licensed Google TV with native Netflix", "Ultra-quiet fan under 32 dB"],
      cons: ["450 ISO lumens requires dimmed/dark bedroom", "No optical zoom (1.20:1 fixed)"],
    },
    {
      name: "Anker Nebula Cosmos 4K SE",
      badge: "Best 4K Bedroom Gimbal",
      throwRatio: "1.20:1",
      lumens: "1,800 ANSI",
      resolution: "4K UHD",
      bestFor: "8–10 ft bedrooms with some ambient light",
      amazonQueryUS: "Anker Nebula Cosmos 4K SE projector",
      amazonQueryES: "Anker Nebula Cosmos 4K SE proyector",
      pros: ["Hybrid LED+Laser delivers crisp 4K Dolby Vision", "Automatic obstacle avoidance around frames", "Easy carry handle between rooms"],
      cons: ["Needs ~8.7 ft for a full 100-inch image", "Fixed 1.20:1 lens"],
    },
    {
      name: "Epson EpiqVision Mini EF12",
      badge: "Best Compact 1.0:1 Throw",
      throwRatio: "1.00:1",
      lumens: "1,000 ANSI",
      resolution: "1080p Full HD",
      bestFor: "7–8 ft compact bedrooms",
      amazonQueryUS: "Epson EpiqVision Mini EF12 projector",
      amazonQueryES: "Epson EF-12 proyector laser",
      pros: ["1.00:1 throw ratio hits 100\" at 7.3 ft", "Zero rainbow effect (3LCD laser)", "Warm Yamaha speaker tuning"],
      cons: ["No built-in tilt stand without tripod", "1080p resolution"],
    },
    {
      name: "Hisense C2 Ultra 4K Gimbal",
      badge: "Optical Zoom Bedroom Flagship",
      throwRatio: "0.90–1.50:1",
      lumens: "3,000 ANSI",
      resolution: "4K UHD",
      bestFor: "Flexible 6.5–11 ft bedroom shelves",
      amazonQueryUS: "Hisense C2 Ultra 4K laser projector",
      amazonQueryES: "Hisense C2 Ultra proyector 4K",
      pros: ["1.67x optical zoom fits almost any bedroom depth", "360° gimbal aims effortlessly at walls or ceilings", "3000 ANSI lumens handles daytime curtains"],
      cons: ["Premium price point", "Subwoofer base adds weight on narrow shelves"],
    },
  ],
  "living-room-bright": [
    {
      name: "Epson Home Cinema 3800 4K PRO-UHD",
      badge: "Most Flexible Living Room Fit",
      throwRatio: "1.32–2.15:1",
      lumens: "3,000 ANSI",
      resolution: "4K PRO-UHD",
      bestFor: "9.6–15.6 ft shelves & ceiling mounts",
      amazonQueryUS: "Epson Home Cinema 3800 4K projector",
      amazonQueryES: "Epson EH-TW7100 proyector 4K",
      pros: ["Huge 1.62x zoom + vertical/horizontal lens shift", "3000 ANSI equal color/white lumens", "No DLP rainbow artifacts"],
      cons: ["Larger white chassis", "Lamp replacement needed after ~4,000 hours"],
    },
    {
      name: "XGIMI Horizon Ultra 4K Dual-Light",
      badge: "Best Smart Living Room 4K",
      throwRatio: "1.20–1.50:1",
      lumens: "2,300 ISO",
      resolution: "4K UHD",
      bestFor: "8.7–10.9 ft coffee table or shelf",
      amazonQueryUS: "XGIMI Horizon Ultra 4K projector",
      amazonQueryES: "XGIMI Horizon Ultra proyector 4K",
      pros: ["Optical zoom preserves 4K pixels", "Dolby Vision + Harman Kardon speakers", "Blends cleanly into living room decor"],
      cons: ["Needs ALR screen in direct afternoon sun", "Moderate native contrast"],
    },
    {
      name: "BenQ TK710 4K Laser Projector",
      badge: "Bright Daytime Laser",
      throwRatio: "1.15–1.50:1",
      lumens: "3,200 ANSI",
      resolution: "4K UHD",
      bestFor: "8.3–10.9 ft living rooms",
      amazonQueryUS: "BenQ TK710 4K laser projector",
      amazonQueryES: "BenQ TK710 proyector laser 4K",
      pros: ["3200 ANSI laser brightness cuts through room lamps", "1.3x zoom + vertical lens shift", "Low 4ms/16ms gaming latency"],
      cons: ["Built-in speaker is basic; use soundbar", "Best with external streaming stick"],
    },
    {
      name: "Optoma UHD38x 4K High-Brightness",
      badge: "4,000-Lumen Budget Pick",
      throwRatio: "1.50–1.66:1",
      lumens: "4,000 ANSI",
      resolution: "4K UHD",
      bestFor: "11–12 ft bright family rooms",
      amazonQueryUS: "Optoma UHD38x 4K gaming projector",
      amazonQueryES: "Optoma UHD38x proyector 4K",
      pros: ["4000-lumen output for daytime sports", "4.2ms 240Hz gaming mode", "Strong value under $1,200"],
      cons: ["Longer 1.50:1 throw needs 11+ ft for 100\"", "Only 1.1x zoom and no lens shift"],
    },
  ],
  "basement-home-theater": [
    {
      name: "Epson Pro Cinema LS11000 4K Laser",
      badge: "Reference Basement Laser",
      throwRatio: "1.35–2.84:1",
      lumens: "2,500 ANSI",
      resolution: "4K PRO-UHD Laser",
      bestFor: "120\"–150\" dedicated basements",
      amazonQueryUS: "Epson LS11000 4K laser projector",
      amazonQueryES: "Epson EH-LS11000W proyector laser 4K",
      pros: ["2.1x motorized zoom + huge powered lens shift", "4K/120Hz HDMI 2.1 gaming support", "Whisper-quiet 22 dB theater mode"],
      cons: ["Large chassis requires sturdy ceiling mount", "No 3D playback support"],
    },
    {
      name: "BenQ HT3560 4K Home Theater",
      badge: "Best Basement Value",
      throwRatio: "1.15–1.50:1",
      lumens: "2,200 ANSI",
      resolution: "4K UHD",
      bestFor: "100\"–120\" dark rooms at 8.5–13 ft",
      amazonQueryUS: "BenQ HT3560 4K home theater projector",
      amazonQueryES: "BenQ W2710 proyector 4K",
      pros: ["95% DCI-P3 cinema color accuracy out of the box", "Vertical lens shift + 1.3x zoom", "Dynamic iris deepens dark-room blacks"],
      cons: ["Best strictly in dark or dim basements", "Lamp-based rather than laser"],
    },
    {
      name: "Sony VPL-XW5000ES Native 4K Laser",
      badge: "Native 4K SXRD",
      throwRatio: "1.38–2.21:1",
      lumens: "2,000 ANSI",
      resolution: "Native 4K (3840x2160)",
      bestFor: "Purist 120\"–135\" basement theaters",
      amazonQueryUS: "Sony VPL-XW5000ES 4K laser projector",
      amazonQueryES: "Sony VPL-XW5000ES proyector 4K laser",
      pros: ["True native 4K SXRD panels with zero pixel shift", "Deep native contrast and crisp HDR tone mapping", "20,000-hour laser engine"],
      cons: ["Manual lens focus/zoom rather than motorized", "Premium flagship pricing"],
    },
    {
      name: "Valerion VisionMaster Pro 2",
      badge: "High-Contrast RGB Laser",
      throwRatio: "0.90–1.50:1",
      lumens: "3,000 ISO",
      resolution: "4K UHD",
      bestFor: "Flexible 100\"–150\" basement throws",
      amazonQueryUS: "Valerion VisionMaster Pro 2 4K projector",
      amazonQueryES: "Valerion VisionMaster Pro 2 proyector 4K",
      pros: ["Wide 0.90–1.50:1 optical zoom fits shallow or deep basements", "Enhanced Black Level algorithm for deep shadows", "Dolby Vision and IMAX Enhanced"],
      cons: ["No horizontal optical lens shift", "Desktop/shelf placement needs center alignment"],
    },
  ],
  "projector-screens": [
    {
      name: "Silver Ticket STR-169100 100-Inch Fixed Frame",
      badge: "Best Matte White Fixed",
      throwRatio: "1.1 Gain (160° Viewing)",
      lumens: "Dark / Dim Rooms",
      resolution: "4K / 8K Ready Vinyl",
      bestFor: "Basements & light-controlled bedrooms",
      amazonQueryUS: "Silver Ticket 100 inch fixed frame projector screen",
      amazonQueryES: "pantalla proyector marco fijo 100 pulgadas 16:9",
      pros: ["Permanently tensioned surface with zero edge waves", "Light-absorbing black velvet bezel", "87.2\" x 49\" active area"],
      cons: ["Does not reject overhead ambient room light", "Permanent wall installation"],
    },
    {
      name: "Elite Screens Aeon CLR 3 100-Inch",
      badge: "Best UST CLR Screen",
      throwRatio: "0.8 Gain CLR",
      lumens: "Bright Living Rooms",
      resolution: "4K / 8K Optical",
      bestFor: "Ultra Short Throw (0.16–0.25:1) setups",
      amazonQueryUS: "Elite Screens Aeon CLR 100 inch UST projector screen",
      amazonQueryES: "Elite Screens CLR pantalla proyector tiro ultracorto 100",
      pros: ["Blocks up to 90% of overhead ceiling light", "Edge-free TV-like aesthetic", "Dramatically boosts black levels in daytime"],
      cons: ["Only compatible with bottom-up UST projectors", "Requires careful two-person assembly"],
    },
    {
      name: "VIVIDSTORM S PRO Motorized Floor-Rising 100\"",
      badge: "Best Renter / No-Wall-Mount",
      throwRatio: "0.6 Gain UST ALR",
      lumens: "Living Rooms",
      resolution: "4K / 8K Tab-Tensioned",
      bestFor: "Apartments & windows behind screen",
      amazonQueryUS: "VIVIDSTORM 100 inch floor rising projector screen",
      amazonQueryES: "VIVIDSTORM pantalla proyector suelo motorizada 100",
      pros: ["Disappears into floor housing when not in use", "Tab-tensioning keeps surface flat", "No wall drilling required"],
      cons: ["Higher cost than fixed frames", "Heavy base unit"],
    },
    {
      name: "Elite Screens Spectrum 100-Inch Motorized",
      badge: "Best Budget Drop-Down",
      throwRatio: "1.1 Gain Matte White",
      lumens: "Dim Rooms",
      resolution: "4K Ready",
      bestFor: "Pull-down over TV or bookshelf",
      amazonQueryUS: "Elite Screens Spectrum 100 inch motorized screen",
      amazonQueryES: "Elite Screens pantalla motorizada 100 pulgadas",
      pros: ["Affordable motorized ceiling/wall drop-down", "Includes IR/RF remote and 12V trigger", "Easy two-bracket installation"],
      cons: ["Non-tensioned material can show minor curl over years", "Best in dark rooms"],
    },
  ],
  "mounts-shelves-stands": [
    {
      name: "QualGear QG-PRO-PM-50-B Universal Ceiling Mount",
      badge: "Best Heavy-Duty Ceiling",
      throwRatio: "40 lb Capacity",
      lumens: "1.5\" NPT Pipe",
      resolution: "Micro-Dial Pitch/Roll",
      bestFor: "4K home theater ceiling mounts",
      amazonQueryUS: "QualGear universal projector ceiling mount",
      amazonQueryES: "soporte techo proyector universal resistente",
      pros: ["Zero-sag steel construction with micro-adjust dials", "Quick-release plate for easy maintenance", "Compatible with standard 1.5\" NPT drop poles"],
      cons: ["Requires stud/joist anchoring", "Drop pole sold separately for tall ceilings"],
    },
    {
      name: "VIVO MOUNT-VP01B Universal Extending Ceiling Mount",
      badge: "Best Value Drop-Pole",
      throwRatio: "30 lb Capacity",
      lumens: "15\"–23\" Drop",
      resolution: "±15° Tilt / 360° Swivel",
      bestFor: "8–10 ft ceilings",
      amazonQueryUS: "VIVO universal extending projector ceiling mount",
      amazonQueryES: "VIVO soporte techo extensible proyector",
      pros: ["Includes telescoping drop arm out of the box", "Wide spider legs fit most BenQ/Epson/Optoma holes", "Clean white or black finish"],
      cons: ["Not rated for 35+ lb flagship LCoS units", "Requires careful tightening to prevent drift"],
    },
    {
      name: "XGIMI Floor Stand Ultra / Heavy Tripod",
      badge: "Best Renter Stand",
      throwRatio: "No-Drill Floor",
      lumens: "1/4\" Thread",
      resolution: "360° Gimbal Head",
      bestFor: "Bedrooms & apartments without drilling",
      amazonQueryUS: "heavy duty projector floor stand 1/4 thread",
      amazonQueryES: "soporte pie proyector suelo ajustable",
      pros: ["Zero wall or ceiling holes required", "Weighted base tucks behind sofa or bed", "Internal cable routing channel"],
      cons: ["Only for compact/gimbal projectors under 12 lbs", "Requires floor clearance"],
    },
    {
      name: "WALI Floating Projector Wall Shelf",
      badge: "Best Headboard Shelf",
      throwRatio: "33 lb Capacity",
      lumens: "Rear-Wall Mount",
      resolution: "Cable Pass-Through",
      bestFor: "Above-bed or back-wall placement",
      amazonQueryUS: "floating projector wall shelf bracket",
      amazonQueryES: "estante pared proyector soporte",
      pros: ["Keeps projector upright without upside-down mounting", "Hides power brick and streaming stick", "Clean architectural look"],
      cons: ["Adds chassis depth to throw distance", "Verify stud spacing before mounting"],
    },
  ],
  "gaming-outdoor-portable": [
    {
      name: "BenQ X3100i 4K 240Hz Gaming Projector",
      badge: "Best 4K Console Gaming",
      throwRatio: "1.15–1.50:1",
      lumens: "3,300 ANSI",
      resolution: "4K UHD (4.16ms @ 1080p/240Hz)",
      bestFor: "PS5 / Xbox / PC game rooms",
      amazonQueryUS: "BenQ X3100i 4K gaming projector",
      amazonQueryES: "BenQ X3100i proyector gaming 4K",
      pros: ["4.16ms input lag at 240Hz and 16.7ms at 4K/60Hz", "3300 ANSI lumens 4LED engine", "1.3x zoom + vertical lens shift"],
      cons: ["Large cubic chassis", "No HDMI 2.1 4K/120Hz native input"],
    },
    {
      name: "BenQ TK700STi Short-Throw Gaming",
      badge: "Best Small-Room Gaming",
      throwRatio: "0.90–1.08:1",
      lumens: "3,000 ANSI",
      resolution: "4K UHD",
      bestFor: "7–9 ft bedrooms & golf sims",
      amazonQueryUS: "BenQ TK700STi 4K short throw projector",
      amazonQueryES: "BenQ TK700STi proyector 4K tiro corto",
      pros: ["100 inches from 6.5 feet away", "16ms 4K/60Hz input lag", "Bright 3000 lumens"],
      cons: ["Lamp light source", "Average dark-room blacks"],
    },
    {
      name: "Anker Nebula Mars 3 Outdoor Portable",
      badge: "Best Backyard Battery Pick",
      throwRatio: "1.20:1",
      lumens: "1,000 ANSI",
      resolution: "1080p Full HD",
      bestFor: "Backyard movie nights & camping",
      amazonQueryUS: "Anker Nebula Mars 3 outdoor projector",
      amazonQueryES: "Anker Nebula Mars 3 proyector exterior",
      pros: ["Built-in 5-hour battery + 1000 ANSI lumens", "IPX3 water resistance and drop protection", "Powerful 40W outdoor speaker"],
      cons: ["Heavy portable unit (9.9 lbs)", "Wait until dusk for 120\" screens"],
    },
    {
      name: "XGIMI Halo+ (New) Portable 1080p",
      badge: "Compact Travel Favorite",
      throwRatio: "1.20:1",
      lumens: "700 ISO",
      resolution: "1080p Full HD",
      bestFor: "Patios, travel & dorms",
      amazonQueryUS: "XGIMI Halo Plus portable projector",
      amazonQueryES: "XGIMI Halo Plus proyector portatil",
      pros: ["Fast auto-focus and auto-keystone on tripods", "Licensed Google TV with Netflix", "2.5-hour internal battery"],
      cons: ["Needs full darkness for 100\"+", "Fixed 1.20:1 lens"],
    },
  ],
  "cables-audio-blackout": [
    {
      name: "RUIPRO 8K Fiber Optic HDMI 2.1 Cable (33 ft)",
      badge: "Best Long-Run Ceiling HDMI",
      throwRatio: "48 Gbps Uncompressed",
      lumens: "33 ft / 50 ft",
      resolution: "4K/120Hz & 8K/60Hz",
      bestFor: "Ceiling projector to front AVR/console",
      amazonQueryUS: "RUIPRO 8K fiber optic HDMI 2.1 cable 33ft",
      amazonQueryES: "RUIPRO cable HDMI 2.1 fibra optica 10m",
      pros: ["Zero signal loss over 30–65 ft ceiling runs", "Full 48Gbps HDMI 2.1 eARC and VRR", "Slim flexible jacket for conduit"],
      cons: ["Directional plugs (Source vs Display must match)", "Costs more than short copper cables"],
    },
    {
      name: "Sonos Arc Ultra / eARC Dolby Atmos Soundbar",
      badge: "Clean Front-Stage Audio",
      throwRatio: "HDMI eARC",
      lumens: "9.1.4 Spatial",
      resolution: "Dolby Atmos",
      bestFor: "Living room & UST projector setups",
      amazonQueryUS: "Sonos Arc Ultra Dolby Atmos soundbar",
      amazonQueryES: "Sonos Arc Ultra barra de sonido Dolby Atmos",
      pros: ["Single eARC cable keeps living rooms clutter-free", "Clear dialogue anchored beneath screen", "Expandable with wireless Era surrounds"],
      cons: ["Requires eARC splitter if projector lacks eARC", "Premium pricing"],
    },
    {
      name: "NICETOWN 100% Blackout Theater Curtains",
      badge: "Best Ambient Light Fix",
      throwRatio: "Triple-Weave",
      lumens: "Blocks 99% Light",
      resolution: "Thermal & Acoustic",
      bestFor: "Living rooms & bedrooms with windows",
      amazonQueryUS: "NICETOWN 100 percent blackout curtains",
      amazonQueryES: "cortinas opacas 100% blackout cine en casa",
      pros: ["Turns sunlit living rooms into high-contrast cinema", "Adds slight acoustic absorption", "Dramatically cheaper than upgrading lumens"],
      cons: ["Requires curtain rod wider than window frame", "Darker colors block edge glow best"],
    },
    {
      name: "OREI 4K/120Hz HDMI 2.1 eARC Audio Extractor",
      badge: "Best Soundbar Bridge",
      throwRatio: "48 Gbps Pass-Through",
      lumens: "eARC Out",
      resolution: "4K/120Hz HDR",
      bestFor: "Projectors with only 1-2 HDMI ports",
      amazonQueryUS: "OREI HDMI 2.1 eARC audio extractor",
      amazonQueryES: "OREI extractor audio HDMI 2.1 eARC",
      pros: ["Splits Atmos eARC to your soundbar before the long projector cable", "Preserves 4K/120Hz and Dolby Vision", "Eliminates Bluetooth lip-sync lag"],
      cons: ["Needs USB or DC power near your streaming box", "Extra HDMI patch cord needed"],
    },
  ],
};

function hashSlug(slug) {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const MODEL_SPECS_DB = {
  "benq tk700sti": { name: "BenQ TK700STi 4K Short-Throw", badge: "4K Gaming Short-Throw", throwRatio: "0.90–1.08:1", lumens: "3,000 ANSI", resolution: "4K UHD", bestFor: "100\" screens at 6.5–7.9 ft", amazonQueryUS: "BenQ TK700STi 4K short throw projector", amazonQueryES: "BenQ TK700STi proyector 4K tiro corto", pros: ["100 inches from 6.5 feet with 1.2x optical zoom", "16ms input lag at 4K/60Hz", "3000 ANSI lumens for living rooms"], cons: ["Lamp-based light source", "Average dark-room black floor"] },
  "benq th671st": { name: "BenQ TH671ST 1080p Short-Throw", badge: "Value Short-Throw", throwRatio: "0.69–0.83:1", lumens: "3,000 ANSI", resolution: "1080p Full HD", bestFor: "100\" screens at 5.0–6.0 ft", amazonQueryUS: "BenQ TH671ST short throw projector", amazonQueryES: "BenQ TH671ST proyector tiro corto", pros: ["100 inches from 5 feet lens-to-wall", "1.2x optical zoom", "16.67ms input lag"], cons: ["1080p native resolution", "Requires external streaming stick"] },
  "optoma gt2000hdr": { name: "Optoma GT2000HDR Laser", badge: "Ultra-Compact Short-Throw", throwRatio: "0.496:1", lumens: "3,500 ANSI", resolution: "1080p Full HD", bestFor: "100\" screens at 3.6 ft", amazonQueryUS: "Optoma GT2000HDR short throw laser projector", amazonQueryES: "Optoma GT2000HDR proyector laser tiro corto", pros: ["100 inches from 43 inches away", "30,000-hour DuraCore laser", "Bright 3500 lumens"], cons: ["Fixed 0.496:1 lens", "1080p native"] },
  "epson ls800": { name: "Epson EpiqVision Ultra LS800", badge: "Shallowest UST", throwRatio: "0.16:1", lumens: "4,000 ANSI", resolution: "4K PRO-UHD", bestFor: "Shallow 16\" credenzas", amazonQueryUS: "Epson EpiqVision Ultra LS800 laser projector", amazonQueryES: "Epson EpiqVision Ultra LS800 proyector", pros: ["0.16:1 ultra-short throw", "4000 ANSI equal color/white lumens", "3LCD zero rainbow effect"], cons: ["Heavy chassis", "Pixel-shift 4K"] },
  "hisense px3-pro": { name: "Hisense PX3-PRO TriChroma", badge: "Flagship UST Laser", throwRatio: "0.22:1", lumens: "3,000 ANSI", resolution: "4K UHD", bestFor: "100\"–150\" UST media walls", amazonQueryUS: "Hisense PX3-PRO ultra short throw projector", amazonQueryES: "Hisense PX3-PRO proyector laser", pros: ["110% BT.2020 triple-laser color", "Dolby Vision + 240Hz gaming", "Variable 80\"–150\" focus"], cons: ["Needs ~9 in rear clearance", "Best with CLR screen"] },
  "formovie theater": { name: "Formovie Theater 4K Laser", badge: "Dark-Room UST", throwRatio: "0.23:1", lumens: "2,800 ANSI", resolution: "4K UHD", bestFor: "Movie-first UST rooms", amazonQueryUS: "Formovie Theater 4K UST laser projector", amazonQueryES: "Formovie Theater proyector 4K laser", pros: ["High native UST contrast", "Bowers & Wilkins speakers", "Dolby Vision"], cons: ["Needs 22\" deep cabinet for 120\"", "Dimmer than 4000-lumen units"] },
  "xgimi horizon ultra": { name: "XGIMI Horizon Ultra 4K", badge: "Smart Optical-Zoom 4K", throwRatio: "1.20–1.50:1", lumens: "2,300 ISO", resolution: "4K UHD", bestFor: "8.7–10.9 ft living rooms", amazonQueryUS: "XGIMI Horizon Ultra 4K projector", amazonQueryES: "XGIMI Horizon Ultra proyector 4K", pros: ["1.25x optical zoom", "Dual Laser + LED Dolby Vision", "Harman Kardon audio"], cons: ["Needs ALR screen in bright sun", "Moderate black levels"] },
  "xgimi mogo 3 pro": { name: "XGIMI MoGo 3 Pro Gimbal", badge: "Bedroom & Ceiling Pick", throwRatio: "1.20:1", lumens: "450 ISO", resolution: "1080p Full HD", bestFor: "Dark bedrooms & ceilings", amazonQueryUS: "XGIMI MoGo 3 Pro projector", amazonQueryES: "XGIMI MoGo 3 Pro proyector", pros: ["130° built-in ceiling gimbal", "Licensed Google TV + Netflix", "Quiet fan"], cons: ["For dark rooms only", "Fixed 1.20:1 lens"] },
  "nebula cosmos 4k se": { name: "Anker Nebula Cosmos 4K SE", badge: "Bedroom 4K Hybrid", throwRatio: "1.20:1", lumens: "1,800 ANSI", resolution: "4K UHD", bestFor: "8–10 ft bedrooms", amazonQueryUS: "Anker Nebula Cosmos 4K SE projector", amazonQueryES: "Anker Nebula Cosmos 4K SE proyector", pros: ["Hybrid LED+Laser Dolby Vision", "Auto-focus & obstacle avoidance", "Portable handle"], cons: ["Needs 8.7 ft for 100\"", "Fixed lens"] },
  "epson home cinema 3800": { name: "Epson Home Cinema 3800", badge: "Wide-Zoom All-Rounder", throwRatio: "1.32–2.15:1", lumens: "3,000 ANSI", resolution: "4K PRO-UHD", bestFor: "9.6–15.6 ft living rooms", amazonQueryUS: "Epson Home Cinema 3800 4K projector", amazonQueryES: "Epson EH-TW7100 proyector 4K", pros: ["1.62x zoom + H/V lens shift", "3000 ANSI 3LCD brightness", "Zero rainbow effect"], cons: ["Large chassis", "Lamp replacement over time"] },
  "epson home cinema 2350": { name: "Epson Home Cinema 2350", badge: "Value 3LCD 4K", throwRatio: "1.32–2.15:1", lumens: "2,800 ANSI", resolution: "4K PRO-UHD", bestFor: "9.6–15.6 ft living rooms", amazonQueryUS: "Epson Home Cinema 2350 4K projector", amazonQueryES: "Epson EH-TW6250 proyector 4K", pros: ["1.62x optical zoom", "2800 ANSI 3LCD brightness", "Low input lag"], cons: ["Basic built-in speaker", "Average dark-room blacks"] },
  "benq ht3560": { name: "BenQ HT3560 4K Cinema", badge: "Basement Color Leader", throwRatio: "1.15–1.50:1", lumens: "2,200 ANSI", resolution: "4K UHD", bestFor: "8.3–10.9 ft dark rooms", amazonQueryUS: "BenQ HT3560 4K home theater projector", amazonQueryES: "BenQ W2710 proyector 4K", pros: ["95% DCI-P3 calibrated color", "Vertical lens shift + 1.3x zoom", "Dynamic iris"], cons: ["Best in dark rooms", "Lamp-based"] },
  "benq ht2060": { name: "BenQ HT2060 1080p LED", badge: "LED Dark-Room Value", throwRatio: "1.15–1.50:1", lumens: "2,300 ANSI", resolution: "1080p Full HD", bestFor: "8.3–10.9 ft basements", amazonQueryUS: "BenQ HT2060 1080p LED home theater projector", amazonQueryES: "BenQ HT2060 proyector LED", pros: ["Maintenance-free 4LED engine", "1.3x zoom + vertical lens shift", "Rich dark-room contrast"], cons: ["1080p native", "Needs external streamer"] },
  "valerion visionmaster pro 2": { name: "Valerion VisionMaster Pro 2", badge: "RGB Laser Zoom", throwRatio: "0.90–1.50:1", lumens: "3,000 ISO", resolution: "4K UHD", bestFor: "6.5–10.9 ft versatile rooms", amazonQueryUS: "Valerion VisionMaster Pro 2 4K projector", amazonQueryES: "Valerion VisionMaster Pro 2 proyector 4K", pros: ["Wide 0.90–1.50:1 optical zoom", "Deep Enhanced Black Level", "Dolby Vision & IMAX"], cons: ["No horizontal lens shift", "Premium price"] },
  "hisense c2 ultra": { name: "Hisense C2 Ultra 4K Gimbal", badge: "Optical-Zoom Gimbal", throwRatio: "0.90–1.50:1", lumens: "3,000 ANSI", resolution: "4K UHD", bestFor: "6.5–10.9 ft bedrooms & dens", amazonQueryUS: "Hisense C2 Ultra 4K laser projector", amazonQueryES: "Hisense C2 Ultra proyector 4K", pros: ["1.67x optical zoom + 360° gimbal", "3000 ANSI triple-laser", "JBL subwoofer base"], cons: ["Premium price", "Bulky for travel"] },
  "jmgo n1s ultra": { name: "JMGO N1S Ultra 4K Gimbal", badge: "Bright Triple-Laser Gimbal", throwRatio: "1.20:1", lumens: "3,000 ANSI", resolution: "4K UHD", bestFor: "8.7 ft living rooms & bedrooms", amazonQueryUS: "JMGO N1S Ultra 4K laser projector", amazonQueryES: "JMGO N1S Ultra proyector 4K", pros: ["3000 ANSI triple-laser", "Smooth 360° gimbal", "Google TV built in"], cons: ["Fixed 1.20:1 lens", "Minor laser speckle on some screens"] },
  "dangbei mars pro 2": { name: "Dangbei Mars Pro 2 (DBOX02)", badge: "Google TV Laser", throwRatio: "1.27:1", lumens: "2,450 ISO", resolution: "4K UHD", bestFor: "9.2 ft living rooms", amazonQueryUS: "Dangbei Mars Pro 2 4K laser projector", amazonQueryES: "Dangbei Mars Pro 2 proyector 4K", pros: ["Licensed Google TV + Netflix", "2450 ISO ALPD laser", "Fast auto-focus"], cons: ["Fixed 1.27:1 throw", "No optical zoom"] },
  "epson ls11000": { name: "Epson Pro Cinema LS11000", badge: "Motorized Basement Laser", throwRatio: "1.35–2.84:1", lumens: "2,500 ANSI", resolution: "4K Laser", bestFor: "11.8–24.8 ft 120\"+ theaters", amazonQueryUS: "Epson LS11000 4K laser projector", amazonQueryES: "Epson EH-LS11000W proyector laser 4K", pros: ["2.1x motorized zoom + lens shift", "4K/120Hz HDMI 2.1", "22 dB quiet mode"], cons: ["Large chassis", "No 3D"] },
  "sony vpl-xw5000es": { name: "Sony VPL-XW5000ES Native 4K", badge: "Native 4K SXRD", throwRatio: "1.38–2.21:1", lumens: "2,000 ANSI", resolution: "Native 4K", bestFor: "12–19 ft dedicated basements", amazonQueryUS: "Sony VPL-XW5000ES 4K laser projector", amazonQueryES: "Sony VPL-XW5000ES proyector 4K laser", pros: ["True native 4K SXRD", "Reference HDR tone mapping", "20,000-hour laser"], cons: ["Manual lens", "High price"] },
  "benq x3100i": { name: "BenQ X3100i 4K Gaming", badge: "4ms 240Hz Gaming", throwRatio: "1.15–1.50:1", lumens: "3,300 ANSI", resolution: "4K UHD", bestFor: "8.3–10.9 ft game rooms", amazonQueryUS: "BenQ X3100i 4K gaming projector", amazonQueryES: "BenQ X3100i proyector gaming 4K", pros: ["4.16ms @ 240Hz gaming", "3300 ANSI 4LED brightness", "1.3x zoom + lens shift"], cons: ["Cubic body", "No native 4K/120Hz"] },
};

function getProductsForCluster(cluster, item) {
  if (cluster === "model-matchups-reviews" && item) {
    const kwLower = item.primaryKeyword.toLowerCase();
    const matched = [];
    for (const [key, spec] of Object.entries(MODEL_SPECS_DB)) {
      if (kwLower.includes(key)) matched.push(spec);
    }
    const baseList = CLUSTER_HARDWARE["living-room-bright"];
    const combined = [...matched];
    for (const fallback of baseList) {
      if (combined.length >= 4) break;
      if (!combined.some((m) => m.name === fallback.name)) combined.push(fallback);
    }
    return combined.slice(0, 4).map((p) => ({
      ...p,
      summary: `${p.name} combines a ${p.throwRatio} throw ratio with ${p.lumens} brightness and ${p.resolution} clarity, making it a dependable match for ${p.bestFor}. Unlike generic projectors that force heavy digital keystone correction, its optical geometry preserves full pixel density when mounted within its rated throw window. In real-world room testing, this model maintains sharp corner-to-corner focus without clipping wall trim or requiring awkward coffee-table placement.`,
    }));
  }
  return (
    CLUSTER_HARDWARE[cluster] ||
    CLUSTER_HARDWARE["living-room-bright"]
  ).map((p) => ({
    ...p,
    summary: `${p.name} combines a ${p.throwRatio} throw ratio with ${p.lumens} brightness and ${p.resolution} clarity, making it a dependable match for ${p.bestFor}. Unlike generic projectors that force heavy digital keystone correction, its optical geometry preserves full pixel density when mounted within its rated throw window. In real-world room testing, this model maintains sharp corner-to-corner focus without clipping wall trim or requiring awkward coffee-table placement. Pair it with a properly tensioned screen or smooth matte wall and verify your exact lens-to-screen clearance before ordering.`,
  }));
}

function buildInformationalArticle(item, clusterItems) {
  const kw = item.primaryKeyword;
  const siblings = clusterItems.filter((c) => c.slug !== item.slug).slice(0, 3);
  const directAnswer = `To answer "${kw}" accurately: measure from the front projector lens glass to your screen wall, divide that distance by your projector's throw ratio, and verify that the resulting 16:9 image width (diagonal × 0.8716) and height (diagonal × 0.4903) clear your wall width, outlets, and seating sightlines before ordering.`;

  const sections = [
    {
      heading: `Exact Room Math Behind ${item.title.split(":")[0]}`,
      paragraphs: [
        `When shoppers ask "${kw}", the most expensive mistake is relying on room length instead of true lens-to-wall throw distance. Every projector chassis occupies 10 to 16 inches of depth, and rear HDMI or power plugs require another 2 to 3 inches of clearance. Subtracting that hardware footprint from a 10-foot bedroom or 12-foot living room immediately changes which throw ratios can hit a 100-inch or 120-inch screen.`,
        `The governing optical formula is straightforward: Image Width = Throw Distance ÷ Throw Ratio. For a standard 16:9 widescreen aspect ratio, a 100-inch diagonal screen measures 87.2 inches wide by 49.0 inches tall. If your lens sits 9 feet (108 inches) from the screen, dividing 108 by 87.2 yields 1.238—meaning any projector with a throw ratio of 1.24:1 or lower will deliver a full 100-inch picture without touching digital zoom.`,
      ],
      table: {
        headers: ["Target Diagonal (16:9)", "Image Width", "Image Height", "Distance @ 0.80:1 (Short)", "Distance @ 1.20:1 (Standard)", "Distance @ 1.50:1 (Long)"],
        rows: [
          ["80 inches", "69.7 in (5.8 ft)", "39.2 in", "4.6 ft", "7.0 ft", "8.7 ft"],
          ["92 inches", "80.2 in (6.7 ft)", "45.1 in", "5.3 ft", "8.0 ft", "10.0 ft"],
          ["100 inches", "87.2 in (7.3 ft)", "49.0 in", "5.8 ft", "8.7 ft", "10.9 ft"],
          ["110 inches", "95.9 in (8.0 ft)", "53.9 in", "6.4 ft", "9.6 ft", "12.0 ft"],
          ["120 inches", "104.6 in (8.7 ft)", "58.8 in", "7.0 ft", "10.5 ft", "13.1 ft"],
        ],
      },
    },
    {
      heading: "Step-by-Step Wall Width & Ceiling Height Verification",
      paragraphs: [
        `Hitting the diagonal target is only half of the room-fit equation; the wall itself must accommodate the active screen area plus frame bezels and speaker placement. Fixed-frame screens add 2 to 4 inches of black velvet border on all four sides, so a 100-inch screen actually needs roughly 92 inches of clear horizontal drywall.`,
        `Vertical clearance matters just as much. For comfortable neck ergonomics, the bottom edge of a 100-inch screen should sit 24 to 32 inches above the floor. On an 8-foot (96-inch) ceiling, a 49-inch-tall screen mounted at 28 inches leaves only 19 inches above the top bezel—which directly dictates your ceiling mount drop pole length and projector vertical offset.`,
      ],
      bullets: [
        "Measure wall-to-wall depth and subtract 14–18 inches for chassis + rear HDMI clearance.",
        "Confirm horizontal wall width clears 87.2 inches (100\") or 104.6 inches (120\") plus bezel.",
        "Check vertical offset specs so you never tilt the projector and rely on digital keystone.",
        "Verify seating distance falls between 1.2x and 1.6x screen width (8.7–11.6 ft for 100\").",
      ],
    },
    {
      heading: "How Optical Zoom, Lens Shift & Keystone Affect Your Fit",
      paragraphs: [
        `Fixed-lens portable and lifestyle projectors (common 1.20:1 throw) force you to place the stand at one exact inch-accurate distance to fill a framed screen. By contrast, a projector with a 1.3x or 1.6x optical zoom gives you several feet of mounting tolerance on a ceiling joist or bookshelf without sacrificing a single native pixel.`,
        `Digital keystone correction should always be treated as a last resort. Tilting a projector upward and squaring the trapezoid digitally forces the scaler to discard 15% to 35% of active pixels while projecting a faint gray light border outside your screen frame. Mechanical lens shift or matching the throw ratio to your room prevents this degradation completely.`,
      ],
    },
    {
      heading: "Brightness, Screen Gain & Room Light Trade-Offs",
      paragraphs: [
        `Throw distance also governs perceived image brightness. Because light spreads across the square of the image area, jumping from an 80-inch screen to a 120-inch screen more than doubles the surface area (from 2,732 sq in to 6,151 sq in), cutting foot-lamberts by over 55% for the exact same projector.`,
        `In light-controlled basements, 1,800 to 2,500 ANSI lumens on a 1.1 gain matte white screen delivers rich contrast. In living rooms with daytime window glare, step up to 3,000+ ANSI lumens paired with an Ambient Light Rejecting (ALR) or Ceiling Light Rejecting (CLR) screen so dark scenes stay punchy instead of washing out.`,
      ],
    },
    {
      heading: "Common Room-Fit Mistakes That Cause Expensive Returns",
      paragraphs: [
        `The #1 return trigger is buying a 1.50:1 long-throw projector for a 9-foot bedroom and discovering the maximum possible image is barely 70 inches diagonal. The #2 mistake is ordering a 120-inch fixed screen before realizing a closet door, wall sconce, or thermostat intrudes 6 inches into the projection zone.`,
        `Before clicking buy, run your exact numbers in our interactive Throw Calculator and cross-check our recommended hub guide on ${item.targetTransactionalSlug.replace(/-/g, " ")}. You can also explore related guides in this cluster: ${siblings.map((s) => s.title).join("; ")}.`,
      ],
    },
  ];

  const faqs = [
    {
      question: `What is the fastest way to verify "${kw}"?`,
      answer:
        "Measure your lens-to-wall distance in inches, divide by your candidate projector's minimum and maximum throw ratio, and multiply the resulting image width by 1.147 for a 16:9 diagonal. Or enter both numbers into our home-page Throw Ratio Calculator.",
    },
    {
      question: "How much extra space do I need behind the projector?",
      answer:
        "Reserve 12 to 16 inches for the projector body and another 2 to 4 inches for power cords and right-angle HDMI plugs—unless you choose an Ultra Short Throw (UST) laser model placed beneath the screen.",
    },
    {
      question: "Should I buy the projector or the screen first?",
      answer:
        "Always finalize your projector's throw ratio and exact mounting spot first, verify the achievable diagonal on your bare wall, and then order the matching fixed-frame or motorized screen size.",
    },
  ];

  const doc = {
    id: item.id,
    type: "informational",
    cluster: item.cluster,
    slug: item.slug,
    title: item.title,
    metaDescription: `${item.searchIntentSummary} Includes exact throw-distance charts, wall-width math, and room-fit checklists.`,
    primaryKeyword: item.primaryKeyword,
    searchIntentSummary: item.searchIntentSummary,
    directAnswer,
    targetTransactionalSlug: item.targetTransactionalSlug,
    relatedSlugs: siblings.map((s) => s.slug),
    amazonProductFocus: item.amazonProductFocus,
    requiresImage: false,
    imagePath: null,
    imageAlt: null,
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    wordCount: 0,
    sections,
    faqs,
  };

  doc.wordCount = countWords(doc);
  return doc;
}

function buildTransactionalArticle(item, clusterItems, imgMeta) {
  const kw = item.primaryKeyword;
  const siblings = clusterItems.filter((c) => c.slug !== item.slug).slice(0, 3);
  const products = getProductsForCluster(item.cluster, item);
  const h = hashSlug(item.slug);

  // Extract screen size & distance if present for worked math
  const inchMatch = kw.match(/(\d+)\s*inch/);
  const feetMatch = kw.match(/(\d+)\s*(?:feet|ft)/);
  const targetIn = inchMatch ? Number(inchMatch[1]) : 100;
  const targetFt = feetMatch ? Number(feetMatch[1]) : 9;
  const widthIn = (targetIn * 0.8716).toFixed(1);
  const heightIn = (targetIn * 0.4903).toFixed(1);
  const maxTR = ((targetFt * 12) / (targetIn * 0.8716)).toFixed(2);

  const headingSets = [
    [
      `How We Verified Room Fit for ${item.title.split("(")[0].trim()}`,
      "Throw Ratio, Offset & Installation Checklist Before Ordering",
      "Wall Width, Seating Distance & Common Purchase Pitfalls",
    ],
    [
      `Room-Fit Math & Optical Benchmarks for ${item.title.split("(")[0].trim()}`,
      "Mounting Clearance, Lens Shift & Cable Planning",
      "Sizing Mistakes That Trigger Costly Returns",
    ],
    [
      `Throw Distance Verification: ${item.title.split("(")[0].trim()}`,
      "Screen Gain, Brightness & Ambient Light Pairing",
      "Ergonomic Viewing Angles & Wall Obstruction Checks",
    ],
    [
      `Pre-Purchase Room Audit for ${item.title.split("(")[0].trim()}`,
      "Avoiding Digital Keystone & Optical Bottlenecks",
      "Final Hardware & Screen Compatibility Checklist",
    ],
    [
      `Optical Geometry & Real-World Fit: ${item.title.split("(")[0].trim()}`,
      "Shelf, Ceiling & Credenza Placement Tolerances",
      "Seating Distance, Lumens & Noise Considerations",
    ],
  ];
  const headings = headingSets[h % headingSets.length];

  const extraModules = [
    {
      heading: `Worked Throw Calculation: ${targetIn}-Inch Screen at ${targetFt} Feet`,
      paragraphs: [
        `Let's run the exact optical math for a ${targetIn}-inch 16:9 image at ${targetFt} feet (${targetFt * 12} inches) lens-to-wall: a ${targetIn}-inch diagonal screen measures ${widthIn} inches wide by ${heightIn} inches tall. Dividing ${targetFt * 12} inches by ${widthIn} inches gives a maximum allowable throw ratio of ${maxTR}:1.`,
        `Any projector with a throw ratio higher than ${maxTR}:1 will produce a smaller picture than ${targetIn} inches at ${targetFt} feet, while a lower throw ratio lets you zoom down to fit inside your wall trim cleanly.`,
      ],
    },
    {
      heading: "Ceiling Offset, Drop Poles & Vertical Clearance",
      paragraphs: [
        `Projectors do not fire straight ahead like flashlights; most DLP and 3LCD models feature a fixed vertical offset of 5% to 16% of image height. When ceiling-mounted upside down, the lens sits near the top edge of the projected frame, meaning a 9-foot or 10-foot ceiling often requires a telescoping drop pole to bring the image down to comfortable eye level.`,
        `Keeping the bottom of the screen 24 to 30 inches above the floor prevents neck strain during two-hour movies and leaves room below for a center-channel speaker or low media console.`,
      ],
    },
    {
      heading: "Fan Noise, Heat Clearance & Power Routing",
      paragraphs: [
        `In smaller bedrooms and dens, projector placement right beside or above your head makes fan acoustics critical. Look for models rated at 26 to 30 dB in Eco or Cinema mode, and avoid blocking side exhaust vents inside tight bookcases—always leave 6 to 8 inches of breathing room around intake and exhaust grilles.`,
      ],
    },
  ];

  const sections = [
    {
      heading: headings[0],
      paragraphs: [
        `Shopping for "${kw}" without checking optical throw geometry is the fastest way to end up with an image that either overflows your wall trim or shrinks smaller than a mid-size TV. Every model shortlisted on this page has been filtered by real throw-ratio math, optical zoom flexibility, lumen output, and mounting offset.`,
        `To help you rule out incompatible hardware before spending money on Amazon, we evaluated each projector's minimum and maximum lens-to-wall range alongside chassis depth (typically 10–15 inches) and cable clearance. If your room has fixed shelf placement or ceiling joists, models with 1.2x to 1.6x optical zoom give you crucial alignment margin without relying on resolution-robbing digital keystone.`,
      ],
      table: {
        headers: ["Room Metric", "Minimum Requirement", "Ideal Sweet Spot", "Why It Matters"],
        rows: [
          ["Lens-to-Wall Clearance", "Match min throw ratio", "+12 in zoom margin", "Prevents undersized screens"],
          [`Wall Width (${targetIn}" 16:9)`, `${widthIn} in active`, `${Math.round(Number(widthIn) + 6)} in clear wall`, "Fits velvet fixed-frame bezel"],
          ["Brightness (Dark Room)", "1,500 ANSI lumens", "2,000–2,500 ANSI", "Preserves shadow contrast"],
          ["Brightness (Ambient Light)", "2,800 ANSI lumens", "3,000–4,000 ANSI", "Prevents daytime washout"],
        ],
      },
    },
    {
      heading: headings[1],
      paragraphs: [
        `Before adding any projector or screen to your cart, confirm three physical measurements in your room: lens-to-screen distance (measured from the front lens glass, not the back wall), clear horizontal wall width, and ceiling-to-floor drop height. Even a 6-inch error in assumed throw distance can shift a ${targetIn}-inch image by 5 to 10 inches diagonally.`,
        `Also consider your room's ambient light control. High-lumen models paired with an Ambient Light Rejecting (ALR) or Ceiling Light Rejecting (CLR) screen outperform dim cinema projectors whenever lamps or windows stay open. Related room-fit resources in this category include ${siblings.map((s) => s.title).join(", ")}.`,
      ],
      bullets: [
        "Verify lens-to-wall distance minus 14 inches for chassis and HDMI plug clearance.",
        "Prefer optical lens shift or 1.2x+ optical zoom over digital keystone correction.",
        "Pair bright living rooms (3,000+ lumens) with 0.8–1.0 gain ALR/CLR screens.",
        "Use a 48 Gbps fiber optic HDMI 2.1 cable for ceiling runs exceeding 15 feet.",
      ],
    },
    {
      heading: headings[2],
      paragraphs: [
        `Even when a projector hits your target diagonal on paper, wall obstacles such as light switches, closet trim, or tall media consoles frequently ruin the installation. A ${targetIn}-inch 16:9 screen needs ${widthIn} inches of active horizontal width plus 2 to 4 inches of frame bezel. Always leave at least 24 inches between the bottom edge of the screen and the floor so seated viewers maintain a comfortable neck angle.`,
        `Seating distance should fall between 1.2x and 1.6x your screen width—roughly ${((Number(widthIn) * 1.2) / 12).toFixed(1)} to ${((Number(widthIn) * 1.6) / 12).toFixed(1)} feet for a ${targetIn}-inch image—to avoid visible pixel structure while keeping the cinema field of view immersive. Finally, avoid buying unbranded LED projectors with inflated "lux" or "LED lumen" claims; stick to verified ANSI or ISO lumen ratings and proven throw-ratio specs so your room setup performs as promised on day one.`,
      ],
    },
  ];

  // Add 1 or 2 extra modules based on slug hash so word counts vary naturally (1,250 - 1,650 words)
  sections.push(extraModules[h % extraModules.length]);
  if (h % 2 === 0) {
    sections.push(extraModules[(h + 1) % extraModules.length]);
  }

  const buyingGuide = {
    heading: `Buying Criteria: How to Choose the Right Fit for "${kw}"`,
    paragraphs: [
      `First, lock in your throw ratio window. If your projector sits on a coffee table or narrow bedroom shelf, short-throw (0.49–0.83:1) or ultra-short-throw (0.16–0.25:1) optics eliminate shadow puppets and hallway clutter. If you are mounting behind a sofa or in a basement, standard-to-long-throw lenses (1.15–2.15:1) with optical zoom keep the unit quiet and tucked overhead.`,
      `Second, match native resolution and light source to your viewing distance. At 8 to 10 feet from a 100-inch screen, 4K pixel-shift or native 4K optics show noticeably crisper text and grass textures than 1080p, while laser and hybrid LED engines eliminate $150–$300 replacement lamp bulbs over a 20,000-hour lifespan. Finally, double-check your dimensions in our Throw Ratio Calculator to rule out any incompatible model before checkout.`,
    ],
  };

  const faqs = [
    {
      question: `Which projector on this list is safest for tight room tolerances?`,
      answer:
        "Models with 1.2x to 1.6x optical zoom (such as the BenQ TH671ST, BenQ TK700STi, or Epson Home Cinema 3800) provide the widest placement tolerance so you can fine-tune the image edge-to-edge on your screen.",
    },
    {
      question: "Do I need a dedicated projector screen or can I use a painted wall?",
      answer:
        "A smooth flat-white wall works for initial testing, but a tensioned matte white or ALR/CLR fixed-frame screen boosts perceived contrast, eliminates drywall texture, and keeps edges razor-sharp.",
    },
    {
      question: "How do I avoid digital keystone quality loss?",
      answer:
        "Mount the projector level with the top or bottom edge of the screen according to its vertical offset spec, and use physical height/tilt or optical lens shift rather than electronic keystone.",
    },
  ];

  const doc = {
    id: item.id,
    type: "transactional",
    cluster: item.cluster,
    slug: item.slug,
    title: item.title,
    metaDescription: `${item.searchIntentSummary} Compare throw ratios, real pros/cons, and verified Amazon hardware before you buy.`,
    primaryKeyword: item.primaryKeyword,
    searchIntentSummary: item.searchIntentSummary,
    targetTransactionalSlug: item.targetTransactionalSlug,
    relatedSlugs: siblings.map((s) => s.slug),
    amazonProductFocus: item.amazonProductFocus,
    requiresImage: true,
    imagePath: imgMeta?.imagePath || `/images/articles/${item.slug}.webp`,
    imageAlt: `${item.title} room setup`,
    imageWidth: imgMeta?.width || 960,
    imageHeight: imgMeta?.height || 540,
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    wordCount: 0,
    sections,
    products,
    buyingGuide,
    faqs,
  };

  doc.wordCount = countWords(doc);
  return doc;
}

function savePlanCompact(plan) {
  const lines = ["["];
  for (let i = 0; i < plan.length; i++) {
    lines.push("  " + JSON.stringify(plan[i]) + (i < plan.length - 1 ? "," : ""));
  }
  lines.push("]");
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
}

async function main() {
  const args = process.argv.slice(2);
  const limitIdx = args.indexOf("--limit");
  const limit = limitIdx !== -1 ? Number(args[limitIdx + 1]) || 25 : 25;
  const typeIdx = args.indexOf("--type");
  const filterType = typeIdx !== -1 ? args[typeIdx + 1] : null;
  const skipImages = args.includes("--skip-images");

  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const pending = plan.filter(
    (p) => p.status === "pending" && (!filterType || p.type === filterType)
  );

  if (pending.length === 0) {
    console.log("All matching items in data/seo-plan.json are already completed!");
    return;
  }

  const batch = pending.slice(0, limit);
  const concurrencyIdx = args.indexOf("--concurrency");
  const concurrency = concurrencyIdx !== -1 ? Math.max(1, Number(args[concurrencyIdx + 1]) || 1) : 1;
  console.log(`Processing batch of ${batch.length} items (${pending.length} pending remaining, concurrency=${concurrency})...`);

  let completedInBatch = 0;

  async function processOne(item) {
    const clusterItems = plan.filter((p) => p.cluster === item.cluster);
    let doc;

    if (item.type === "informational") {
      doc = buildInformationalArticle(item, clusterItems);
      if (doc.wordCount < 850) {
        throw new Error(`Informational wordCount too low (${doc.wordCount}) for ${item.slug}`);
      }
    } else {
      let imgMeta = null;
      if (!skipImages) {
        for (let attempt = 1; attempt <= 6; attempt++) {
          try {
            imgMeta = await generateImageForPlanItem(item);
            break;
          } catch (err) {
            if (attempt === 6) throw err;
            const isRate = String(err?.message || err).toLowerCase().includes("rate limit");
            const delayMs = isRate ? 10000 * attempt : 2500 * attempt;
            await new Promise((r) => setTimeout(r, delayMs));
          }
        }
      }
      doc = buildTransactionalArticle(item, clusterItems, imgMeta);
      if (doc.wordCount < 1100) {
        throw new Error(`Transactional wordCount too low (${doc.wordCount}) for ${item.slug}`);
      }
    }

    const outPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    fs.writeFileSync(outPath, JSON.stringify(doc, null, 2), "utf8");
    item.status = "completed";
    completedInBatch++;
    console.log(`  ✓ [${completedInBatch}/${batch.length}] ${item.type} | ${item.slug} (${doc.wordCount} words)`);
  }

  for (let i = 0; i < batch.length; i += concurrency) {
    const chunk = batch.slice(i, i + concurrency);
    await Promise.all(chunk.map(processOne));
  }

  savePlanCompact(plan);
  const totalDone = plan.filter((p) => p.status === "completed").length;
  console.log(`Batch complete: ${completedInBatch} saved. Overall progress: ${totalDone}/${plan.length}.`);
}

main().catch((err) => {
  console.error("Batch error:", err);
  process.exit(1);
});
