// Sketch #006 "I Can't Wait": every timing in one place (30 fps, global frames). Script v1.2 (2026-11-21): the
// creator found v1.1 rushed, so every beat breathes (target ~30-32 s) and only dead air is cut.
// Everything is DERIVED from the voice takes (cues.ts: Rhubarb + word times), so swapping a take re-flows the reel.
import { CUES, WORDS } from "./cues";

export const FPS = 30;
export type LineId = "boy_00" | "girl_00" | "boy_00b" | "girl_01" | "boy_01" | "girl_02" | "boy_02" | "boy_03" | "girl_03" | "boy_05" | "girl_04" | "boy_04";
export type Line = {
  id: LineId;
  who: "boy" | "girl";
  at: number; // file start (global frame); each take has ~50 ms of room tone at the head
  gain: number;
  phone?: number; // heard through his phone until this global frame (band-passed copy in public/episodes/006/mix/)
  pages: number[]; // caption pages, words per page (falls back to an automatic split if the take's word count differs)
  hot: string[]; // highlighted words (matched without punctuation, any case)
  upper?: string[]; // words shown in capitals
};

const fr = (s: number) => Math.round(s * FPS);
const norm = (w: string) => w.toLowerCase().replace(/[^a-z']/g, "");
/** Seconds from the take's start to the end of its last spoken mouth shape. */
export const speechEnd = (id: LineId) => CUES[id].reduce((e, c) => (c.value !== "X" ? c.end : e), 0);
/** Seconds from the take's start to the n-th (0-based) word containing `w`; `frac` of the take if not found. */
const wAt = (id: LineId, w: string, frac = 0.5, n = 0) => {
  const hits = WORDS[id].filter((x) => norm(x.text).includes(w));
  return hits[Math.min(n, hits.length - 1)]?.start ?? speechEnd(id) * frac;
};
const after = (at: number, id: LineId, gap: number) => at + fr(speechEnd(id)) + gap;

// ---------- shot 1: the lazy call (sprawled upside down on the sofa) ----------
const S1 = 0;
const RING = { from: 0, pick: 11 }; // rings from frame 0, he lazily answers
const aBoy00 = 14;
const aGirl00 = after(aBoy00, "boy_00", 4);
const aBoy00b = after(aGirl00, "girl_00", 4);
const aGirl01 = after(aBoy00b, "boy_00b", 5);
// ---------- shot 2: he springs up on "see you" ----------
const S2 = aGirl01 + fr(wAt("girl_01", "see", 0.8));
const aBoy01 = Math.max(S2 + 6, after(aGirl01, "girl_01", 1));
// ---------- shot 3: the gleeful prep montage; her line lands mid-spritz ----------
const S3 = after(aBoy01, "boy_01", 6);
const aGirl02 = S3 + 56;
const SCAR = aGirl02 + fr(wAt("girl_02", "i'm", 0.45)) - 1; // cut to her car for "I'm on my period."
const SCRATCH = aGirl02 + fr(wAt("girl_02", "period", 0.8));
// ---------- shot 4: the collapse ----------
const S4 = after(aGirl02, "girl_02", 4);
const aBoy02 = S4 + 14;
const MEAN = aBoy02 + fr(wAt("boy_02", "mean", 0.6));
// ---------- shot 5: the idea ----------
const S5 = after(aBoy02, "boy_02", 14);
const aBoy03 = S5 + 14;
const WAIT = aBoy03 + fr(wAt("boy_03", "wait", 0.25));
const NEIGH = aBoy03 + fr(wAt("boy_03", "neighbour", 0.4));
// ---------- shot 6: her (sincere), then him at the window (L-cut) ----------
const S6 = after(aBoy03, "boy_03", 8);
const aGirl03 = S6 + 2;
const SWIN = aGirl03 + fr(wAt("girl_03", "i'll", 0.78)) - 1;
const S7a = Math.max(SWIN + 44, after(aGirl03, "girl_03", 26));
// ---------- 7a-7e: the street ----------
const S7b = S7a + 52;
const S7c = S7b + 48;
const aBoy05 = S7c + 6;
const S7d = Math.max(S7c + 50, after(aBoy05, "boy_05", 6));
const S7e = S7d + 54;
const aGirl04 = S7e + 16;
const SSNOW = after(aGirl04, "girl_04", 4);
const SCLOSE = SSNOW + 22;
const aBoy04 = SCLOSE + 4;
export const TOTAL = after(aBoy04, "boy_04", 30);

export const SHOTS = {
  s1: { from: S1, to: S2 }, // hook: lazy, upside down on the sofa, chips on his belly
  s2: { from: S2, to: S3 }, // he springs up, the chips fly: "Oh REALLY? I can't WAIT!"
  s3: { from: S3, to: SCAR }, // prep montage: match + candle, finger-gun, cologne x2 (her "One thing..." mid-spritz)
  s3car: { from: SCAR, to: S4 }, // her car: "I'm on my period."
  s4: { from: S4, to: S5 }, // the collapse
  s5: { from: S5, to: S6 }, // the idea
  her: { from: S6, to: SWIN }, // her, completely sincere
  win: { from: SWIN, to: S7a }, // L-cut: him at the window, car pulls up, pale side-eye
  s7a: { from: S7a, to: S7b },
  s7b: { from: S7b, to: S7c },
  s7c: { from: S7c, to: S7d },
  s7d: { from: S7d, to: S7e },
  s7e: { from: S7e, to: TOTAL },
} as const;

export const CUTS = {
  s7aWide: S7a + 12,
  s7bBoy: S7b + 35,
  s7dBoy: S7d + 14,
  s7dProof: S7d + 28,
  s7eSnow: SSNOW,
  s7eClose: SCLOSE,
};

export const LINES: Line[] = [
  { id: "boy_00", who: "boy", at: aBoy00, gain: 1, pages: [2], hot: [] },
  { id: "girl_00", who: "girl", at: aGirl00, gain: 0.95, phone: 99999, pages: [2, 2], hot: [] },
  { id: "boy_00b", who: "boy", at: aBoy00b, gain: 1, pages: [1], hot: [] },
  { id: "girl_01", who: "girl", at: aGirl01, gain: 0.95, phone: 99999, pages: [1, 4, 3], hot: [] },
  { id: "boy_01", who: "boy", at: aBoy01, gain: 1, pages: [2, 3], hot: ["really", "wait"], upper: ["really", "wait"] },
  { id: "girl_02", who: "girl", at: aGirl02, gain: 0.95, phone: SCAR, pages: [2, 4], hot: ["period"] },
  { id: "boy_02", who: "boy", at: aBoy02, gain: 1, pages: [3, 2], hot: [] },
  { id: "boy_03", who: "boy", at: aBoy03, gain: 1, pages: [3, 3, 3, 4], hot: ["wait", "fire"], upper: ["wait"] },
  { id: "girl_03", who: "girl", at: aGirl03, gain: 0.95, pages: [2, 4, 2], hot: ["street"] },
  { id: "boy_05", who: "boy", at: aBoy05, gain: 1, pages: [3], hot: [] },
  { id: "girl_04", who: "girl", at: aGirl04, gain: 0.95, pages: [3, 2], hot: ["cuddles"] },
  { id: "boy_04", who: "boy", at: aBoy04, gain: 0.5, pages: [1], hot: ["cuddles"] }, // tiny, about -6 dB
];

/** Beat keys (global frames). */
export const K = {
  // 1
  ring: RING,
  // 2
  spring: { from: S2, to: S2 + 8 },
  // 3 montage
  match: { from: S3, strike: S3 + 4, lit: S3 + 14, to: S3 + 22 },
  gun: { from: S3 + 22, click: S3 + 30, to: S3 + 40 },
  spritzA: { from: S3 + 40, mist: S3 + 44, to: S3 + 52 },
  spritzB: { from: S3 + 52, mist: S3 + 56, to: S3 + 66 },
  scratch: SCRATCH,
  // 4
  browL: { from: S4 + 4, to: S4 + 10 },
  browR: { from: S4 + 12, to: S4 + 18 },
  dead: { from: MEAN - 4, to: MEAN + 4 },
  candleOut: MEAN + 3,
  defeated: { from: after(aBoy02, "boy_02", 0), to: after(aBoy02, "boy_02", 10) },
  // 5
  dart: [S5, S5 + 2, S5 + 4, S5 + 6] as const,
  ting: S5 + 9,
  push: { from: S5 + 8, to: S5 + 20 },
  idea: { from: WAIT - 2, to: WAIT + 6 },
  point: { from: NEIGH, to: NEIGH + 8 },
  // 6
  carIn: { from: SWIN + 2, to: SWIN + 14 },
  pale: SWIN + 12,
  slide: { from: SWIN + 22, to: SWIN + 30 },
  // 7a
  yank: S7a + 4,
  pin: S7a + 8,
  blast: S7a + 14,
  foam: { from: S7a + 18, to: S7a + 46 },
  // 7b
  door: { from: S7b + 2, to: S7b + 8 },
  step: { from: S7b + 5, to: S7b + 15 },
  lookHouse: { from: S7b + 15, to: S7b + 19 },
  lookBoy: { from: S7b + 23, to: S7b + 27 },
  // 7c
  spray: S7c + 2,
  hits: [S7c + 6, S7c + 14, S7c + 22, S7c + 32] as const,
  proofFoamed: S7c + 28,
  // 7d
  snowBlink: S7d + 5,
  pfft: S7d + 16,
  shake: { from: S7d + 30, to: S7d + 40 },
  blink: { from: S7d + 39, shut: S7d + 43, open: S7d + 46, to: S7d + 52 },
  // 7e
  walkIn: { from: S7e, to: S7e + 16 },
  turnHead: { from: SSNOW, to: SSNOW + 8 },
  eBlink: SSNOW + 4,
  cap: { from: SSNOW + 8, to: SSNOW + 16 },
  hold: after(aBoy04, "boy_04", 0),
};
