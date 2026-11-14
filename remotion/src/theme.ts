// Design tokens for the channel. Source of truth: ../brand/style.md (colours, type, safe area)
// and ../brand/brand.json (name, handle, tagline). Never hard-code the channel name: read `brand`.
import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import brandJson from "../../brand/brand.json";

export const brand = {
  channelName: brandJson.channelName,
  handle: brandJson.handle,
  tagline: brandJson.tagline,
  nextCaseNumber: brandJson.nextCaseNumber,
} as const;

/** The five brand tokens from style.md. */
export const colors = {
  night: "#0E3B43",
  lamp: "#FFC857",
  paper: "#F7F3E9",
  stamp: "#E4572E",
  ink: "#1B1B1E",
} as const;

/**
 * Secondary colours derived for characters and set dressing. Flat fills only.
 * Chosen to separate in greyscale (light skin/shirt, mid vest/tie, dark hair/trousers).
 */
export const palette = {
  ...colors,
  // set
  nightDeep: "#0A2E34", // wall shadow, screen bezels
  nightLight: "#175058", // wall panels, desk shadow side
  screenOff: "#12474F",
  screenGlow: "#8FD3C7",
  lampDeep: "#F2B441", // outer ring of the lamp pool
  lampPale: "#FFE3A3", // inner core of the lamp pool
  desk: "#7A4A32",
  deskTop: "#9A6142",
  deskDark: "#5C3524",
  folder: "#E9C77B",
  folderDark: "#D2A85A",
  // Mr. Sure (brand/characters.md, refined from the concept sketches)
  skin: "#E8A87C", // sure-skin: warm tan, NOT lamp yellow
  skinShade: "#D18E63",
  hair: "#2B211C",
  shirt: "#F3EAD3", // cream
  trousers: "#7A5236", // sure-trousers
  trousersDark: "#5E3E28",
  shoes: "#1B1B1E",
  pen: "#FFC857",
  lens: "#CFE6E3",
  mouthIn: "#6B2230",
  tongue: "#E77D7D",
  // Proof
  fur: "#23262B", // proof-fur
  furLight: "#3A3F47",
  teal: "#1E5A60", // inner ears, chest patch, eyeshadow
  muzzle: "#3E5B60", // lighter charcoal-teal muzzle so her face reads at phone size
  catEye: "#FFC857",
  nose: "#3E6E73",
  collar: "#E4572E",
} as const;

const baloo = loadBaloo("normal", { weights: ["600", "800"], subsets: ["latin"] });
const mono = loadMono("normal", { weights: ["800"], subsets: ["latin"] });

export const fonts = {
  /** Bold rounded sans for captions and questions. */
  display: baloo.fontFamily,
  /** Mono for stamps and case numbers. */
  mono: mono.fontFamily,
} as const;

export const stroke = {
  /** Ink outline on characters and props (style.md). */
  ink: 4,
  /** Paper rim outside the ink line, so characters survive the night wall (1.41:1). */
  rim: 3.5,
} as const;

export const formats = {
  reel: { width: 1080, height: 1920, fps: 30 },
  long: { width: 1920, height: 1080, fps: 30 },
} as const;

/** Safe area (style.md), in px for the 1080x1920 reel. Keep text and faces out of these bands. */
export const safe = {
  top: 250,
  bottom: 450,
  right: 120,
  left: 0,
} as const;

/** Safe rectangle for any composition size (bands scale with height for non-reel formats). */
export const safeRect = (width: number, height: number) => {
  const isReel = height > width;
  const k = isReel ? 1 : height / 1920;
  const top = Math.round(safe.top * k);
  const bottom = Math.round(safe.bottom * k);
  const right = isReel ? safe.right : Math.round(safe.right * (width / 1080) * 0.5);
  return { left: 0, top, right: width - right, bottom: height - bottom };
};

export const type = {
  question: 92,
  caption: 64,
  stamp: 64,
} as const;

/** Count words the way the 7-word rule counts them. */
export const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
