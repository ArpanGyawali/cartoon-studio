// #005 "The Crows Never Forgot" (fun fact, script v4.1): every timing in one place (30 fps, global frames).
// Everything is DERIVED from the voice takes (cues.ts: Rhubarb + word times), so swapping a take re-flows the reel.
// Storyboard (approved 2026-11-21): ../Storyboard.tsx. Shots: 1 hook, 2 Mr. Sure, 3a net, 3b release + stare,
// 4 two years later, 5 the mob, 6 the mask test, 7 passing it on, 8 peace treaty + 1.5 s hold, 9a photo, 9b window.
import { CUES, WORDS } from "./cues";

export const FPS = 30;
export const HOLD_FRAMES = 45; // scene 8 punchline: 1.5 s, no caption, no sound
export type LineId = "N01" | "S01" | "D01" | "D02" | "D03" | "D04" | "D05" | "D06" | "D07" | "D08" | "P01" | "S02" | "P02";
export type Who = "narrator" | "sure" | "dave" | "proof";
export type Line = {
  id: LineId;
  who: Who;
  at: number; // file start (global frame); each take has ~50 ms of room tone at the head
  gain: number;
  pages: number[]; // caption pages, words per page (auto split if the take's word count differs)
  hot: string[]; // highlighted words (matched without punctuation, any case)
};

const fr = (s: number) => Math.round(s * FPS);
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
/** Seconds from the take's start to the end of its last spoken mouth shape (or last word). */
export const speechEnd = (id: LineId) => {
  const c = CUES[id].reduce((e, q) => (q.value !== "X" ? q.end : e), 0);
  const w = WORDS[id][WORDS[id].length - 1].end;
  return Math.max(c, w);
};
/** Seconds from the take's start to the n-th word containing `w`. */
const wAt = (id: LineId, w: string, n = 0) => {
  const hits = WORDS[id].filter((x) => norm(x.text).includes(w));
  return hits[Math.min(n, hits.length - 1)]?.start ?? speechEnd(id) * 0.5;
};
const after = (at: number, id: LineId, gap: number) => at + fr(speechEnd(id)) + gap;

// ---------- 1 HOOK (v1.1): villain close-up, the mask goes on; daylight; crows land; pull back to a sky full of crows ----------
const S1 = 0;
const aN01 = 2;
const MASKON = aN01 + fr(wAt("N01", "mask")); // the mask snaps on as the narrator says "mask"
const DAYLIGHT = MASKON + 18; // eyes narrow, one brow lifts, then the light snaps back to day
const LAND1 = DAYLIGHT + 10; // crow lands on his head
const LAND2 = LAND1 + 12; // second crow lands on the clipboard
const DART = Math.max(aN01 + fr(wAt("N01", "catch")), LAND2 + 6); // eyes dart L, R, up
const GULP = Math.max(aN01 + fr(wAt("N01", "two")) + 4, DART + 14);
const PULL = aN01 + fr(wAt("N01", "crows", 1)) - 6; // pull back on "the crows STILL"
// ---------- 2 MR. SURE ----------
const S2 = after(aN01, "N01", 3);
const aS01 = S2 + 5;
const GUESS = aS01 + fr(wAt("S01", "five")) - 3;
const TURN2 = aS01 + fr(wAt("S01", "forget")); // the crow's head starts turning to him
const CAW2 = after(aS01, "S01", 5);
const BUZZ = CAW2 + 10;
// ---------- 3a THE ORIGINAL MISTAKE: tiptoe, net, band ----------
const S3a = BUZZ + 20;
const NET = S3a + 20; // whoosh: the net swings down
const NETLAND = NET + 7;
const BAND = NETLAND + 22; // cut-in: the tiny band clicks on
// ---------- 3b release, the stare, CLICK ----------
const S3b = BAND + 22;
const aD01 = S3b + 4;
const PERCH3 = S3b + 18;
const STOP3 = Math.max(PERCH3 + 10, after(aD01, "D01", 2));
const CLICK3 = STOP3 + 20;
// ---------- 4 TWO YEARS LATER ----------
const S4 = CLICK3 + 26;
const aD02 = S4 + 22;
const SPOT4 = aD02 + fr(wAt("D02", "surely"));
const OPEN4 = aD02 + fr(wAt("D02", "forgotten"));
const CAW4 = after(aD02, "D02", 12);
// ---------- 5 THE MOB ----------
const S5 = CAW4 + 14;
const FIVE5 = S5 + 6;
const aD03 = S5 + 14;
const TWENTY5 = aD03 + fr(wAt("D03", "remember")) - 2;
const STORM5 = after(aD03, "D03", 8);
const aD04 = STORM5 + 6;
// ---------- 6 THE MASK TEST ----------
const S6 = after(aD04, "D04", 24);
const SWAP1 = S6 + 6; // hands over face -> plain mask
const aD05 = SWAP1 + 34;
const SWAP2 = after(aD05, "D05", 10); // -> caveman
const SNAP6 = SWAP2 + 9; // every head turns at once
const STORM6 = SNAP6 + 18;
const aD06 = STORM6 + 6;
const SWAP3 = after(aD06, "D06", 4); // -> plain again: instant silence
// ---------- 7 PASSING IT ON ----------
const S7 = SWAP3 + 40;
const POINT7 = S7 + 30;
const SCREAM7 = POINT7 + 12;
const aD07 = SCREAM7 + 22;
const TILT7 = after(aD07, "D07", 2);
// ---------- 8 THE PEACE TREATY ----------
const S8 = TILT7 + 22;
const aD08 = S8 + 8;
const GRAB8 = after(aD08, "D08", 6); // the boss swoops in and takes the ENTIRE bag
const LANDCHICK = GRAB8 + 40;
const CAW8 = LANDCHICK + 8;
const HOLD8 = CAW8 + 13; // eyes crossed; 1.5 s of nothing
// ---------- 9 THE REAL STORY ----------
const S9 = HOLD8 + HOLD_FRAMES;
const PHOTO = S9 + 2;
const aP01 = S9 + 12;
const PILL = aP01 + fr(wAt("P01", "two")) - 2;
const WINLAND = after(aP01, "P01", 4);
const CLICK9 = WINLAND + 14;
const aS02 = CLICK9 + 22;
const aP02 = after(aS02, "S02", 8);
const WALK = aP02 + 4;
const STAMP9 = after(aP02, "P02", 6);
export const TOTAL = STAMP9 + 40;

export const SHOTS = {
  s1: { from: S1, to: S2 },
  s2: { from: S2, to: S3a },
  s3a: { from: S3a, to: S3b },
  s3b: { from: S3b, to: S4 },
  s4: { from: S4, to: S5 },
  s5: { from: S5, to: S6 },
  s6: { from: S6, to: S7 },
  s7: { from: S7, to: S8 },
  s8: { from: S8, to: S9 },
  s9a: { from: S9, to: CLICK9 },
  s9b: { from: CLICK9, to: TOTAL },
} as const;

export const LINES: Line[] = [
  { id: "N01", who: "narrator", at: aN01, gain: 1, pages: [4, 4, 3, 3, 3], hot: ["mask", "two", "years", "still"] },
  { id: "S01", who: "sure", at: aS01, gain: 1, pages: [1, 2, 3, 2], hot: ["five", "seconds"] },
  { id: "D01", who: "dave", at: aD01, gain: 1, pages: [4, 3], hot: ["buddy", "feelings"] },
  { id: "D02", who: "dave", at: aD02, gain: 1, pages: [2, 3], hot: ["forgotten"] },
  { id: "D03", who: "dave", at: aD03, gain: 1, pages: [3], hot: ["remember"] },
  { id: "D04", who: "dave", at: aD04, gain: 1, pages: [1, 3], hot: ["remember"] },
  { id: "D05", who: "dave", at: aD05, gain: 1, pages: [3], hot: ["new", "face"] },
  { id: "D06", who: "dave", at: aD06, gain: 1, pages: [3], hot: ["on"] },
  { id: "D07", who: "dave", at: aD07, gain: 1, pages: [3, 3], hot: ["kids", "me"] },
  { id: "D08", who: "dave", at: aD08, gain: 1, pages: [2, 1], hot: ["peanuts", "friends"] },
  { id: "P01", who: "proof", at: aP01, gain: 1, pages: [2, 3, 2, 3, 4], hot: ["real", "caveman", "two", "point", "seven", "years"] },
  { id: "S02", who: "sure", at: aS02, gain: 1, pages: [4], hot: ["me"] },
  { id: "P02", who: "proof", at: aP02, gain: 1, pages: [3], hot: ["does"] },
];

/** Beat keys (global frames). */
export const K = {
  aN01, maskOn: MASKON, daylight: DAYLIGHT, land1: LAND1, land2: LAND2, dart: DART, gulp: GULP, pull: PULL,
  guess: GUESS, turn2: TURN2, caw2: CAW2, buzz: BUZZ,
  net: NET, netLand: NETLAND, band: BAND,
  perch3: PERCH3, stop3: STOP3, click3: CLICK3,
  spot4: SPOT4, open4: OPEN4, caw4: CAW4,
  five5: FIVE5, twenty5: TWENTY5, storm5: STORM5, aD04,
  swap1: SWAP1, swap2: SWAP2, snap6: SNAP6, storm6: STORM6, swap3: SWAP3, aD05,
  point7: POINT7, scream7: SCREAM7, tilt7: TILT7,
  grab8: GRAB8, landChick: LANDCHICK, caw8: CAW8, hold8: HOLD8,
  photo: PHOTO, pill: PILL, winLand: WINLAND, click9: CLICK9, aS02, aP02, walk: WALK, stamp9: STAMP9,
  aP01, aD08, aD07, aD03, aD02, aD01, aS01,
};
