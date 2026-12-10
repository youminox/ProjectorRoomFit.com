export const AMAZON_TAG_US = "projectorroomfit-20";
export const AMAZON_TAG_ES = "projectorroomfit-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType:
    | "short-throw"
    | "ust"
    | "bedroom"
    | "living-room"
    | "basement"
    | "screen"
    | "mount"
    | "portable"
    | "accessory";
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  priceTier?: "$" | "$$" | "$$$";
  throwRatio?: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & International (US): amazon.com with tag=projectorroomfit-20
 * - Spain (ES): amazon.es with tag=projectorroomfit-21
 */
export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(query: string, region: AmazonStoreRegion): string {
  const q = encodeURIComponent(query);
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user is browsing from Spain/Europe or US/Americas.
 * SSR defaults to "US" since the site is 100% English.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const AMAZON_CATALOG: AmazonProductRecommendation[] = [
  {
    id: "benq-tk700sti",
    badge: "Best Short-Throw 4K",
    title: "BenQ TK700STi 4K Short-Throw Gaming Projector",
    subtitle: "0.90–1.08:1 throw ratio • 100\" from 6.5 ft • 3000 ANSI lumens",
    features: [
      "Projects a 100-inch 16:9 image from just 6.5 to 7.9 feet away",
      "16ms low input lag at 4K/60Hz or 4ms at 1080p/240Hz",
      "3000 ANSI lumens handles moderate living room ambient light",
    ],
    categoryType: "short-throw",
    queryUS: "BenQ TK700STi 4K short throw projector",
    queryES: "BenQ TK700STi proyector 4K tiro corto",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$$",
    throwRatio: "0.90–1.08:1",
  },
  {
    id: "benq-th671st",
    badge: "Best Value Short-Throw",
    title: "BenQ TH671ST 1080p Short-Throw Projector",
    subtitle: "0.69–0.83:1 throw ratio • 100\" from 5.0 ft • 3000 ANSI lumens",
    features: [
      "Hits a massive 100-inch screen from only 5 to 6 feet lens-to-wall",
      "1.2x optical zoom gives flexible mounting tolerance",
      "16.67ms input lag ideal for small-room console gaming",
    ],
    categoryType: "short-throw",
    queryUS: "BenQ TH671ST short throw projector",
    queryES: "BenQ TH671ST proyector tiro corto",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$",
    throwRatio: "0.69–0.83:1",
  },
  {
    id: "optoma-gt2000hdr",
    badge: "Laser Short-Throw",
    title: "Optoma GT2000HDR Short-Throw Laser Projector",
    subtitle: "0.496:1 fixed throw ratio • 100\" from 3.6 ft • 3500 lumens",
    features: [
      "Ultra-compact laser engine delivers 100 inches at 43 inches from wall",
      "30,000-hour maintenance-free DuraCore laser light source",
      "3500 lumens resists washed-out colors in daytime apartments",
    ],
    categoryType: "short-throw",
    queryUS: "Optoma GT2000HDR short throw laser projector",
    queryES: "Optoma GT2000HDR proyector laser tiro corto",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$$",
    throwRatio: "0.496:1",
  },
  {
    id: "hisense-px3-pro",
    badge: "Flagship UST Laser",
    title: "Hisense PX3-PRO TriChroma 4K Ultra Short Throw Laser",
    subtitle: "0.22:1 UST ratio • 100\" from 8.7 in wall clearance • 3000 lumens",
    features: [
      "Sits directly on a low TV credenza inches from the wall",
      "Supports 80\" to 150\" variable image sizes with motorized focus",
      "Dolby Vision, HDR10+, and 110% BT.2020 triple-laser color",
    ],
    categoryType: "ust",
    queryUS: "Hisense PX3-PRO ultra short throw laser projector",
    queryES: "Hisense PX3-PRO proyector laser tiro ultracorto",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$$",
    throwRatio: "0.22:1",
  },
  {
    id: "epson-ls800",
    badge: "Brightest UST",
    title: "Epson EpiqVision Ultra LS800 4K PRO-UHD Laser",
    subtitle: "0.16:1 ultra-short throw • 100\" from 3.9 in rear clearance • 4000 lumens",
    features: [
      "Shortest throw in its class—fits shallow 16-inch credenzas",
      "4000 ANSI lumens of equal color & white brightness for bright rooms",
      "Zero rainbow effect thanks to 3-chip 3LCD laser architecture",
    ],
    categoryType: "ust",
    queryUS: "Epson EpiqVision Ultra LS800 laser projector",
    queryES: "Epson EpiqVision Ultra LS800 proyector laser",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$$",
    throwRatio: "0.16:1",
  },
  {
    id: "xgimi-mogo-3-pro",
    badge: "Bedroom & Ceiling Pick",
    title: "XGIMI MoGo 3 Pro 1080p Portable Projector with Stand",
    subtitle: "1.20:1 throw ratio • 100\" from 8.7 ft • Built-in 130° gimbal",
    features: [
      "Integrated 130-degree tilt stand aims straight at bedroom ceilings",
      "Licensed Google TV with native Netflix and automatic keystone",
      "Whisper-quiet cooling fan ideal for nightstand placement",
    ],
    categoryType: "bedroom",
    queryUS: "XGIMI MoGo 3 Pro projector",
    queryES: "XGIMI MoGo 3 Pro proyector",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$",
    throwRatio: "1.20:1",
  },
  {
    id: "nebula-cosmos-4k-se",
    badge: "Bedroom 4K Gimbal",
    title: "Anker Nebula Cosmos 4K SE Dolby Vision Projector",
    subtitle: "1.20:1 throw ratio • 100\" from 8.7 ft • Hybrid LED+Laser",
    features: [
      "1800 ANSI lumens HybridBeam engine with Dolby Vision",
      "Auto-focus, obstacle avoidance, and screen-fit calibration",
      "Top handle and compact footprint for bedroom-to-living-room moves",
    ],
    categoryType: "bedroom",
    queryUS: "Anker Nebula Cosmos 4K SE projector",
    queryES: "Anker Nebula Cosmos 4K SE proyector",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$$",
    throwRatio: "1.20:1",
  },
  {
    id: "epson-hc-3800",
    badge: "Living Room All-Rounder",
    title: "Epson Home Cinema 3800 4K PRO-UHD Projector",
    subtitle: "1.32–2.15:1 wide zoom • 100\" from 9.6–15.6 ft • 3000 lumens",
    features: [
      "Massive 1.62x optical zoom fits almost any living room shelf or mount",
      "Vertical (±60%) and horizontal (±24%) lens shift—no digital keystone loss",
      "3000 lumens + 3LCD punch holds up with ambient lamps on",
    ],
    categoryType: "living-room",
    queryUS: "Epson Home Cinema 3800 4K projector",
    queryES: "Epson EH-TW7100 proyector 4K",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$$",
    throwRatio: "1.32–2.15:1",
  },
  {
    id: "xgimi-horizon-ultra",
    badge: "Smart Living Room 4K",
    title: "XGIMI Horizon Ultra 4K Dual-Light Dolby Vision",
    subtitle: "1.20–1.50:1 optical zoom • 100\" from 8.7–10.9 ft • 2300 ISO lumens",
    features: [
      "Optical zoom preserves full 4K sharpness across 8.7 to 10.9 ft",
      "Dual Laser + LED light source balances wide color and high brightness",
      "Harman Kardon speakers built in for clean living room installs",
    ],
    categoryType: "living-room",
    queryUS: "XGIMI Horizon Ultra 4K projector",
    queryES: "XGIMI Horizon Ultra proyector 4K",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$$",
    throwRatio: "1.20–1.50:1",
  },
  {
    id: "benq-ht3560",
    badge: "Basement Cinema Value",
    title: "BenQ HT3560 4K HDR Home Theater Projector",
    subtitle: "1.15–1.50:1 throw ratio • 100\" from 8.3–10.9 ft • 2200 lumens",
    features: [
      "Factory-calibrated 95% DCI-P3 color accuracy for dark basements",
      "Vertical lens shift and 1.3x zoom simplify ceiling mounting",
      "Dynamic iris deepens black levels in light-controlled rooms",
    ],
    categoryType: "basement",
    queryUS: "BenQ HT3560 4K home theater projector",
    queryES: "BenQ W2710 proyector 4K cine en casa",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$$",
    throwRatio: "1.15–1.50:1",
  },
  {
    id: "epson-ls11000",
    badge: "Dedicated Theater Reference",
    title: "Epson Pro Cinema LS11000 4K Laser Projector",
    subtitle: "1.35–2.84:1 motorized lens • 120\" from 11.8–24.8 ft • 2500 lumens",
    features: [
      "2.1x motorized zoom + huge powered lens shift for 120\"–150\" walls",
      "4K/120Hz HDMI 2.1 support for big-screen console gaming",
      "20,000-hour laser array with ultra-quiet 22 dB theater mode",
    ],
    categoryType: "basement",
    queryUS: "Epson LS11000 4K laser projector",
    queryES: "Epson EH-LS11000W proyector laser 4K",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$$",
    throwRatio: "1.35–2.84:1",
  },
  {
    id: "silver-ticket-100",
    badge: "Best Fixed Frame Screen",
    title: "Silver Ticket Products STR-169100 100-Inch Fixed Frame Screen",
    subtitle: "16:9 Matte White 1.1 Gain • 4K/8K Ready • Velvet Bezel",
    features: [
      "Tensioned vinyl surface eliminates waves and ripples permanently",
      "Light-absorbing black velvet frame boosts perceived contrast",
      "87.2\" x 49\" viewing area fits most 9-foot bedroom and living walls",
    ],
    categoryType: "screen",
    queryUS: "Silver Ticket 100 inch fixed frame projector screen",
    queryES: "pantalla proyector marco fijo 100 pulgadas 16:9",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$",
  },
  {
    id: "elite-screens-clr-100",
    badge: "Best UST ALR Screen",
    title: "Elite Screens Aeon CLR 3 100-Inch Ceiling Light Rejecting",
    subtitle: "0.8 Gain CLR • Rejects 90% overhead light • Edge-Free Frame",
    features: [
      "Micro-sawtooth optical lenticular grid designed specifically for UST",
      "Preserves deep blacks even with living room ceiling lights turned on",
      "Edge-free design looks like a 100-inch flat-panel TV when off",
    ],
    categoryType: "screen",
    queryUS: "Elite Screens Aeon CLR 100 inch UST projector screen",
    queryES: "Elite Screens CLR pantalla proyector tiro ultracorto 100",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$$$",
  },
  {
    id: "vankyo-ceiling-mount",
    badge: "Universal Ceiling Mount",
    title: "QualGear QG-PRO-PM-50-B Pro-AV Universal Projector Ceiling Mount",
    subtitle: "Supports up to 40 lbs • 1.5\" NPT pipe compatible • Micro-dial tilt",
    features: [
      "Micro-adjust pitch/roll dials align 4K pixels without sagging",
      "Works with flush mount or custom extension drop poles for high ceilings",
      "Quick-release bracket lets you service the projector without re-aiming",
    ],
    categoryType: "mount",
    queryUS: "QualGear universal projector ceiling mount",
    queryES: "soporte techo proyector universal resistente",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$",
  },
  {
    id: "ruipro-fiber-hdmi",
    badge: "Long-Run HDMI 2.1",
    title: "RUIPRO 8K Fiber Optic HDMI 2.1 Cable (33 ft / 10m)",
    subtitle: "48 Gbps Uncompressed • Zero signal drop over 30+ ft • eARC",
    features: [
      "Mandatory for ceiling-mounted projectors over 15 ft from AV receiver",
      "Delivers full 4K/120Hz HDR without handshake dropouts",
      "Slim, flexible armored jacket pulls easily through walls and conduit",
    ],
    categoryType: "accessory",
    queryUS: "RUIPRO 8K fiber optic HDMI 2.1 cable 33ft",
    queryES: "RUIPRO cable HDMI 2.1 fibra optica 10m",
    ctaLabel: "Check Price on Amazon",
    priceTier: "$",
  },
];

export function getCatalogByCategory(
  category: AmazonProductRecommendation["categoryType"]
): AmazonProductRecommendation[] {
  return AMAZON_CATALOG.filter((p) => p.categoryType === category);
}

export function getCatalogByCluster(clusterId: string): AmazonProductRecommendation[] {
  const map: Record<string, AmazonProductRecommendation["categoryType"][]> = {
    "short-throw-small-room": ["short-throw", "screen", "mount"],
    "ultra-short-throw-ust": ["ust", "screen"],
    "bedroom-projectors": ["bedroom", "mount", "screen"],
    "living-room-bright": ["living-room", "screen"],
    "basement-home-theater": ["basement", "screen", "mount"],
    "projector-screens": ["screen", "living-room", "ust"],
    "mounts-shelves-stands": ["mount", "short-throw", "bedroom"],
    "model-matchups-reviews": ["short-throw", "living-room", "basement"],
    "gaming-outdoor-portable": ["short-throw", "bedroom", "screen"],
    "cables-audio-blackout": ["accessory", "mount", "screen"],
  };
  const cats = map[clusterId] || ["short-throw", "living-room", "screen"];
  const items = AMAZON_CATALOG.filter((p) => cats.includes(p.categoryType));
  return items.slice(0, 3);
}
