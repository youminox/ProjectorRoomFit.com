export const SITE_NAME = "ProjectorRoomFit";
export const SITE_DOMAIN = "ProjectorRoomFit.com";
export const SITE_URL = "https://projectorroomfit.com";
export const SITE_TAGLINE = "Throw Ratio Calculator & Room-Fit Projector Buying Guides";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "short-throw-small-room",
    name: "Short-Throw & Small Room Projectors",
    shortName: "Short-Throw & Small Rooms",
    description:
      "Projectors engineered for 4 ft to 10 ft throw distances, tight bedrooms, dorms, and studio apartments.",
    transactionalTarget: 200,
    informationalTarget: 15,
  },
  {
    id: "ultra-short-throw-ust",
    name: "Ultra Short Throw (UST) Laser & Cabinets",
    shortName: "UST Laser & Cabinets",
    description:
      "Wall-hugging laser TV projectors, low-profile credenzas, and exact wall-clearance calculators.",
    transactionalTarget: 160,
    informationalTarget: 10,
  },
  {
    id: "bedroom-projectors",
    name: "Bedroom & Ceiling Projection",
    shortName: "Bedroom Projectors",
    description:
      "Quiet bedside, headboard-shelf, and ceiling-projection setups designed for compact sleeping spaces.",
    transactionalTarget: 160,
    informationalTarget: 10,
  },
  {
    id: "living-room-bright",
    name: "Living Room & Bright-Room Projectors",
    shortName: "Living Room & Bright",
    description:
      "High-lumen 4K and 1080p projectors built to hold contrast in daytime living rooms and apartments.",
    transactionalTarget: 160,
    informationalTarget: 10,
  },
  {
    id: "basement-home-theater",
    name: "Basement & Dedicated Home Theater",
    shortName: "Basement Theater",
    description:
      "Dark-room long-throw 4K projectors for 120-inch to 150-inch cinema walls and dedicated basements.",
    transactionalTarget: 160,
    informationalTarget: 10,
  },
  {
    id: "projector-screens",
    name: "Projector Screens by Room, Size & Gain",
    shortName: "Projector Screens",
    description:
      "Fixed-frame, ALR, CLR, motorized tab-tension, pull-down, and floor-rising screens matched to your room.",
    transactionalTarget: 180,
    informationalTarget: 15,
  },
  {
    id: "mounts-shelves-stands",
    name: "Ceiling Mounts, Wall Mounts & Stands",
    shortName: "Mounts & Stands",
    description:
      "Universal ceiling mounts, drop poles for vaulted ceilings, floating headboard shelves, and heavy-duty tripods.",
    transactionalTarget: 140,
    informationalTarget: 10,
  },
  {
    id: "model-matchups-reviews",
    name: "Model Matchups & Throw-Ratio Reviews",
    shortName: "Model Matchups",
    description:
      "Head-to-head throw-ratio comparisons and single-model room-fit verdicts for popular projector models.",
    transactionalTarget: 160,
    informationalTarget: 5,
  },
  {
    id: "gaming-outdoor-portable",
    name: "Gaming, Sports, Outdoor & Portable",
    shortName: "Gaming & Outdoor",
    description:
      "Low-input-lag 120Hz/240Hz gaming projectors, backyard movie kits, and battery-powered travel models.",
    transactionalTarget: 100,
    informationalTarget: 8,
  },
  {
    id: "cables-audio-blackout",
    name: "Audio, Fiber HDMI & Room Blackout Gear",
    shortName: "Audio & Room Gear",
    description:
      "Long-run fiber optic HDMI 2.1 cables, eARC soundbars, blackout curtains, and lens-shift/keystone accessories.",
    transactionalTarget: 80,
    informationalTarget: 7,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
