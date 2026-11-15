// Case #001 v2: THE timing table. Everything in the reel is placed from here, in frames at 30 fps.
// Voice lines are laid end to end from the real files (public/episodes/001v2/voice/manifest.json):
// `gap` = frames of silence between the previous file's end and this file's start (each file already
// carries ~50 ms of room tone at both ends, so gap 3 ~ 0.2 s of real silence between sentences).
// Retiming = change a gap here; scene starts and gag frames follow, because they are defined as
// offsets from the lines they belong to.
// Edit decisions (coordinator, 2026-11-15): N06 "They did." cut; deadpan pauses before N19 (~0.45 s)
// and N26 (~0.5 s); N03's breathy tail (after ~2.9 s, below -45 dB) is overlapped by N04, not cut.
import manifest from "../../../../public/episodes/001v2/voice/manifest.json";

export const FPS = 30;

export type LineId =
  | "N00" | "S01" | "P01" | "N01" | "N02" | "N03" | "N04" | "N05" | "N07" | "N08" | "N09" | "N10" | "N11" | "N12" | "N13"
  | "N14" | "S02" | "N15" | "N16" | "N17" | "N18" | "N19" | "N20" | "N21" | "N22" | "N23" | "N24" | "S03"
  | "N25" | "N26" | "S04" | "P02";

/**
 * Proof's lines (added 2026-11-15, being recorded). Until P01/P02 appear in the manifest, these
 * estimates hold their place (no audio plays, the mouth chatters on a placeholder rhythm). When the
 * files land, the manifest durations take over automatically: the retime is this one table.
 */
const PENDING: Partial<Record<LineId, { duration: number; text: string; speaker?: string }>> = {
  N00: { duration: 2.2, text: "Machine guns... versus emus. Who won?", speaker: "narrator" },
  P01: { duration: 2.3, text: "He's sure. Let's check the file." },
  P02: { duration: 3.6, text: "Fact check: the army left. Twice. The emus stayed." },
};
type ManifestLine = { file: string; duration: number; text: string; speaker: string; speech: number };
const durOf = (id: LineId) => {
  const l = (manifest.lines as ManifestLine[]).find((x) => x.file === `${id}.wav`);
  if (!l) {
    const p = PENDING[id];
    if (!p) throw new Error(`voice manifest has no ${id}.wav`);
    return { frames: Math.ceil(p.duration * FPS), text: p.text, speaker: p.speaker ?? "proof", speech: p.duration, hasFile: false };
  }
  return { frames: Math.ceil(l.duration * FPS), text: l.text, speaker: l.speaker, speech: l.speech, hasFile: true };
};

type Step = { line: LineId; gap: number } | { wait: number } | { mark: SceneMark };
type SceneMark = `s${number}` | "s7b" | "s13b" | "s13c" | "end";

/** The table. Read top to bottom: it is the reel. */
const STEPS: Step[] = [
  { mark: "s1" }, // hook: gun-cock click on frame 0, the standoff, question card
  { line: "N00", gap: 3 }, // NARRATOR: "Machine guns... versus emus. Who won?" (after the click)
  { wait: -4 }, // +6 frames full-frame hold on the plug before the pull. N00_b ends on ~0.45 s of near-silent tail: scene 2 overlaps it (speech ends 2.70 s into the file)
  { mark: "s2" }, // pull out to the office
  { line: "S01", gap: 3 }, // "Easy. The army."  (tie adjust starts at s2 = anticipation)
  { line: "P01", gap: 8 }, // PROOF: "He's sure. Let's check the file." (wrong buzz sits in this gap)
  { mark: "s3" }, // pushed into the wall screen by now
  { line: "N03", gap: 3 },
  { line: "N04", gap: -7 }, // overlaps only N03's breath tail
  { line: "N05", gap: 3 },
  { mark: "s4" },
  { line: "N07", gap: 4 },
  { mark: "s5" },
  { line: "N08", gap: 2 },
  { mark: "s6" },
  { line: "N09", gap: 3 },
  { line: "N10", gap: 3 },
  { mark: "s7" },
  { line: "N11", gap: 4 },
  { mark: "s7b" }, // cut to the Minister's office
  { line: "N12", gap: 1 },
  { mark: "s8" },
  { line: "N13", gap: 2 }, // the 0.40 s pause before "...and three soldiers" is inside the file
  { line: "N14", gap: 2 },
  { mark: "s9" }, // pull out to the office
  { line: "S02", gap: 9 },
  { wait: 8 },
  { mark: "s10" }, // pushed back in
  { line: "N15", gap: 1 },
  { line: "N16", gap: 3 },
  { mark: "s11" },
  { line: "N17", gap: 2 },
  { line: "N18", gap: 3 },
  { line: "N19", gap: 13 }, // deadpan pause ~0.45 s + tails
  { wait: 9 }, // the emus look up and stroll off
  { mark: "s12" },
  { line: "N20", gap: 1 },
  { line: "N21", gap: 3 },
  { mark: "s13" },
  { line: "N22", gap: 2 },
  { mark: "s13b" }, // NOV 13: it reverses back in
  { line: "N23", gap: 1 },
  { wait: 11 }, // the three-point turn of shame
  { mark: "s13c" }, // DEC 10
  { line: "N24", gap: 1 },
  { mark: "s14" }, // pull out to the office
  { line: "S03", gap: 5 },
  { wait: 8 },
  { mark: "s15" }, // pushed back in: Parliament
  { line: "N25", gap: 1 },
  { line: "N26", gap: 4 }, // deadpan beat before "No." (N25 already ends on ~0.3 s of air)
  { wait: 9 }, // emus finish crossing the window
  { mark: "s16" }, // PUNCHLINE: cut to the field
  { wait: 50 }, // 12-frame pop cascade + 36-frame silent hold + 2
  { mark: "s17" }, // pull out to the office
  { line: "S04", gap: 22 }, // "Huh." as the guess cloud pops
  { line: "P02", gap: 12 }, // PROOF: "Fact check: the army left. Twice. The emus stayed." (she hops up, lands, speaks)
  { wait: 40 }, // she hops down and sits on the file, chirp, loop push
  { mark: "end" },
];

const build = () => {
  let cursor = 0;
  const lines = {} as Record<LineId, { start: number; end: number; frames: number; text: string; speaker: string; hasFile: boolean }>;
  const marks = {} as Record<SceneMark, number>;
  for (const s of STEPS) {
    if ("wait" in s) cursor += s.wait;
    else if ("mark" in s) marks[s.mark] = cursor;
    else {
      const d = durOf(s.line);
      const start = cursor + s.gap;
      lines[s.line] = { start, end: start + d.frames, frames: d.frames, text: d.text, speaker: d.speaker, hasFile: d.hasFile };
      cursor = start + d.frames;
    }
  }
  return { lines, marks };
};

const B = build();
export const L = B.lines;
export const M = B.marks;
export const TOTAL = M.end;

/** Scene ranges [from, to) in reel order. */
export const SCENES: { n: number; key: SceneMark; from: number; to: number }[] = (() => {
  const keys: SceneMark[] = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11", "s12", "s13", "s14", "s15", "s16", "s17"];
  return keys.map((k, i) => ({ n: i + 1, key: k, from: M[k], to: i + 1 < keys.length ? M[keys[i + 1]] : TOTAL }));
})();

// ---------------------------------------------------------------- office <-> story transitions
export const T = 12; // push / pull length
export const PULLS = [
  { at: M.s2 - 4, frames: T }, // hook -> office
  { at: M.s9 - 3, frames: T },
  { at: M.s14 - 3, frames: T },
  { at: M.s17, frames: T },
];
export const PUSHES = [
  { at: M.s3 - T - 1, frames: T + 2 },
  { at: M.s10 - T - 1, frames: T + 2 },
  { at: M.s15 - T - 1, frames: T + 2 },
  { at: TOTAL - 16, frames: 16 }, // loop: back into the standoff screen
];
/** Hard cut points inside the story world (whips marked w). */
export const CUTS = [
  { at: M.s4, whip: true },
  { at: M.s5, whip: false },
  { at: M.s6, whip: true },
  { at: M.s7, whip: false },
  { at: M.s7b, whip: false },
  { at: M.s8, whip: true },
  { at: M.s11, whip: true },
  { at: M.s12, whip: true },
  { at: M.s13, whip: false },
  { at: M.s13b, whip: false },
  { at: M.s13c, whip: false },
  { at: M.s16, whip: false },
];
export const WHIP = 7;

// ---------------------------------------------------------------- gag frames (absolute)
const at = (id: LineId, sec: number) => L[id].start + Math.round(sec * FPS);
export const G = {
  // 1 hook: click + barrel jiggle on f0; the emu leans in, sniffs the barrel under the voice,
  // and the stalk droops into the muzzle just after "Who won?"
  cock: 0,
  sniff: at("N00", 1.1), // the small dip mid-line (waveform 0.95-1.15 s)
  droop: at("N00", 2.72), // just after "won" (speech offset 2.70 s)
  // 2 guess
  tieAdjust: M.s2 + 2,
  easy: L.S01.start + 3,
  cloudIn: L.S01.start + 4,
  proofSideEye: L.S01.start + 24,
  /** Proof turns from Mr. Sure to the camera on "Let's check the file." (P01 cues: "sure" ends 0.66 s). */
  proofToCamera: at("P01", 0.66),
  buzz: L.S01.end + 5,
  // 3
  titleOut: L.N03.end - 18,
  medals: at("N04", 0.3),
  posterIn: at("N05", 0.9),
  posterSlap: at("N05", 1.75), // on "WHEAT"
  // 4
  sackDrop: M.s4 + 4,
  boxOpen: at("N07", 0.45),
  mothOut: at("N07", 0.95), // on "never"
  // 5 horde: one head, ten, hundreds
  head1: M.s5 + 8,
  head10: at("N08", 1.6),
  head100: at("N08", 2.55), // on "twenty thousand"
  // 6
  fenceLean: at("N09", 1.3),
  fenceFall: at("N09", 1.9), // on "knocked down"
  rabbits: L.N10.start,
  // 7
  bang: M.s7 + 8,
  stamp: L.N12.end - 6, // APPROVED on "machine guns"
  // 8
  curtains: M.s8 + 4,
  fanfare: M.s8 + 8,
  guns8: at("N13", 0.75), // "two machine guns"
  bullets8: at("N13", 1.9), // "ten thousand bullets"
  deflate: at("N13", 3.25), // "...and three soldiers"
  invoice: at("N14", 0.4),
  invoiceLand: at("N14", 1.2),
  // 9
  sip: L.S02.start - 4,
  proofTurn: L.S02.start + 14,
  // 10
  ceremony: M.s10 + 2,
  split: at("N16", 0.4),
  swivel: at("N16", 1.4),
  sheepish: L.N16.end - 4,
  // 11
  gunOut: L.N18.start,
  rata: at("N19", 0.55),
  clunk: at("N19", 0.95), // on "jammed"
  reported11: at("N19", 1.25),
  lookUp: L.N19.end - 4,
  stroll: L.N19.end + 6,
  // 12
  bolt: M.s12 + 6,
  chaseStart: at("N20", 1.4),
  reported12: L.N21.start + 2,
  glance: at("N21", 1.1),
  overtake: at("N21", 1.8),
  // 13
  withdrawn1: L.N22.start + 2,
  calNov13: M.s13b,
  withdrawn2: L.N24.start + 2,
  // 14
  count: L.S03.start,
  // 15
  windowEmus: L.N26.start - 10,
  no: L.N26.start + 2,
  lookIn: L.N26.start + 14,
  // 16 punchline
  popStart: M.s16 + 1,
  holdStart: M.s16 + 13,
  holdEnd: M.s16 + 49,
  // 17
  cloudBack: M.s17 + 6,
  cloudPop: L.S04.start - 2,
  caughtOut: L.S04.start - 4,
  proofHop: L.S04.end + 1, // up to the shelf by the tally (12 frames), lands as P02 starts
  /** "The emus stayed." starts here (P02 cues: pause after "Twice." 3.02-3.42 s): the tick and the 2nd pill. */
  stayed: at("P02", 3.42),
  tick: at("P02", 3.42) + 2,
  hopDown: L.P02.end + 2, // down onto the case file
  sitOnFile: L.P02.end + 14,
  chirp: L.P02.end + 22,
};

// ---------------------------------------------------------------- captions (shown while their line plays)
export type Caption = { from: number; to: number; text: string; kind: "fact" | "guess" | "question"; active?: string; /** pill centre y (default: bottom of the safe area) */ y?: number };
export const CAPTIONS: Caption[] = [
  { from: 0, to: M.s2 - 4, text: "Machine guns vs. emus. Who won?", kind: "question" }, // until the pull starts
  { from: G.cloudIn, to: G.proofToCamera, text: "The army. Easy.", kind: "guess" },
  { from: L.N04.start, to: L.N05.end, text: "Ex-soldiers. Wheat farms.", kind: "fact", active: "Ex-soldiers." },
  { from: L.N07.start, to: L.N07.end + 2, text: "The help never came.", kind: "fact", active: "never" },
  { from: G.head10, to: L.N08.end + 2, text: "About 20,000 emus", kind: "fact", active: "20,000" },
  { from: L.N09.start + 6, to: L.N10.end + 2, text: "Crops flattened. Fences down.", kind: "fact", active: "Fences" },
  { from: L.N12.start + 6, to: L.N12.end + 3, text: "They asked for machine guns.", kind: "fact", active: "machine" },
  { from: at("N13", 0.6), to: L.N14.end, text: "3 soldiers. 2 guns. 10,000 rounds.", kind: "fact", active: "3" },
  { from: L.S02.start + 2, to: L.S02.end + 10, text: "Three's plenty.", kind: "guess" },
  { from: L.N15.start, to: L.N16.end + 2, text: "Day one: they split up.", kind: "fact", active: "split" },
  { from: L.N19.start + 6, to: L.N19.end + 12, text: "The gun jammed.", kind: "fact", active: "jammed." },
  { from: L.N21.start + 4, to: L.N21.end + 2, text: "The emus were faster.", kind: "fact", active: "faster." },
  { from: L.N22.start, to: M.s13b, text: "Withdrawn.", kind: "fact", active: "Withdrawn." },
  { from: M.s13b, to: M.s13c, text: "Withdrawn. Back.", kind: "fact", active: "Back." },
  { from: M.s13c, to: L.N24.end + 2, text: "Withdrawn. Back. Withdrawn.", kind: "fact", active: "Withdrawn.@2" },
  { from: L.S03.start + 2, to: L.S03.end + 6, text: "10 bullets per emu?", kind: "fact", active: "10" },
  { from: at("N25", 1.6), to: L.N26.end + 8, text: "Expensive failure? \"No.\"", kind: "fact", active: "\"No.\"" },
  { from: L.P02.start + 1, to: G.stayed, text: "Fact check: the army left. Twice.", kind: "fact", active: "Twice.", y: 860 },
  { from: G.stayed, to: L.P02.end + 14, text: "The emus stayed.", kind: "fact", active: "stayed.", y: 860 },
];
