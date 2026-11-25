// Faces for the F01 animation: expression/arm blending, keyed tracks, Rhubarb lip sync from the timing source,
// talk accents (head bobs on word onsets, brow lift on key words) and brow anticipation before lines.
import type { Arms, Expr, MouthKind, Pt } from "../../../sketch/kit";
import { mouthAtTime } from "../../../lib/lipsync";
import { EASE, bump, clamp01, lerp, lerpPt, type EaseName } from "../../../rigs/moves/ease";
import { WORDS_OF } from "../roughcut/anchors";
import { FPS, LINE, LINES, type LineT } from "../roughcut/timing";
import { MOUTHS } from "./mouths";

export const mixExpr = (a: Expr, b: Expr, t: number): Expr => ({
  lid: lerp(a.lid, b.lid, t),
  eyeScale: lerp(a.eyeScale, b.eyeScale, t),
  pupilScale: lerp(a.pupilScale, b.pupilScale, t),
  look: lerpPt(a.look, b.look, t),
  lookFront: a.lookFront || b.lookFront ? lerpPt(a.lookFront ?? a.look, b.lookFront ?? b.look, t) : undefined,
  brows: [lerpPt(a.brows[0], b.brows[0], t), lerpPt(a.brows[1], b.brows[1], t)],
  mouth: t < 0.5 ? a.mouth : b.mouth,
  tilt: lerp(a.tilt, b.tilt, t),
  sweat: t < 0.5 ? a.sweat : b.sweat,
  tremble: t < 0.5 ? a.tremble : b.tremble,
  blush: t < 0.5 ? a.blush : b.blush,
  sparkle: a.sparkle || b.sparkle ? lerp(a.sparkle ?? 0, b.sparkle ?? 0, clamp01(t)) : undefined,
});

export type ArmsX = Arms & { frontBehind?: boolean };
export const mixArms = (a: ArmsX, b: ArmsX, t: number): ArmsX => ({
  frontElbow: lerpPt(a.frontElbow, b.frontElbow, t),
  frontHand: lerpPt(a.frontHand, b.frontHand, t),
  backElbow: lerpPt(a.backElbow, b.backElbow, t),
  backHand: lerpPt(a.backHand, b.backHand, t),
  backHidden: t < 0.5 ? a.backHidden : b.backHidden,
  frontHidden: t < 0.5 ? a.frontHidden : b.frontHidden,
  frontBehind: t < 0.5 ? a.frontBehind : b.frontBehind,
});

/** Keyed expression: at `at` the face starts changing to `e` over `dur` (default 7) frames. `take` = a big change (brow anticipation + pop). */
export type ExprKey = { at: number; e: Expr; dur?: number; ease?: EaseName; take?: boolean };
export type ArmKey = { at: number; a: ArmsX; dur?: number; ease?: EaseName };

/** Sequential keyed blend (continuous: a key that starts mid-transition blends from where the face is). */
export const keyed = <T>(f: number, keys: { at: number; dur?: number; ease?: EaseName }[], val: (i: number) => T, mix: (a: T, b: T, t: number) => T, defDur: number, defEase: EaseName): T => {
  let cur = val(0);
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.at) break;
    const d = k.dur ?? defDur;
    const t = d <= 0 ? 1 : EASE[k.ease ?? defEase](clamp01((f - k.at) / d));
    cur = mix(cur, val(i), t);
  }
  return cur;
};
export const exprAt = (f: number, keys: ExprKey[]) =>
  keyed(f, keys, (i) => keys[i].e, mixExpr, 7, "settle");
export const armsAt = (f: number, keys: ArmKey[]) =>
  keyed(f, keys, (i) => keys[i].a, mixArms, 9, "settle");

/** Brow anticipation before each `take` key: brows squeeze down 4 frames before, then the new face pops. */
export const takeAnticipation = (f: number, keys: ExprKey[]) => {
  let v = 0;
  for (const k of keys) if (k.take) v -= 0.28 * bump(f, k.at - 5, 8);
  return v;
};

// ---------- speech ----------
/** Lines spoken by `speaker` (timing.ts speaker names: "plumber", "peruggia", ...), or an explicit id list. */
export const linesOf = (speaker?: string, ids?: string[]): LineT[] =>
  ids ? ids.map((id) => LINE[id]).filter(Boolean) : speaker ? LINES.filter((l) => l.speaker === speaker && !!MOUTHS[l.id]) : [];

/** Mouth styles: `smile` keeps a grin's corners up while talking (beaming characters), `grim` keeps teeth clenched. */
export type MouthStyle = "plain" | "smile" | "grim";
const STYLE: Record<MouthStyle, Partial<Record<string, MouthKind>>> = {
  plain: {},
  smile: { A: "smile", B: "grin", C: "beam", D: "cheer", X: "smile" },
  grim: { A: "grimace", B: "grimace", C: "forced", D: "forced", E: "forced", X: "grimace" },
};

export type Speech = { line: LineT; mouth?: MouthKind; t: number };
/** Who is talking at f: the line, the Rhubarb mouth (undefined on rest X unless the style maps X), seconds into the file. */
export const speechAt = (f: number, lines: LineT[], style: MouthStyle = "plain"): Speech | undefined => {
  for (const l of lines) {
    if (f < l.at || f >= l.at + l.fileFrames) continue;
    const t = (f - l.at) / FPS;
    const cues = MOUTHS[l.id];
    if (!cues) return { line: l, t };
    const v = mouthAtTime(cues.mouthCues, t);
    // mouthAtTime folds G/H into the basic set; keep the kit's own G/H shapes when Rhubarb gave them
    const raw = cues.mouthCues.find((c) => t >= c.start && t < c.end)?.value ?? v;
    const shape = (["G", "H"].includes(raw) ? raw : v) as MouthKind;
    const mapped = STYLE[style][shape] ?? (shape === "X" ? undefined : shape);
    return { line: l, mouth: mapped, t };
  }
  return undefined;
};

/** Talk accents: a small head dip on each word onset, a brow lift on the line's key words (hot). */
export const talkAccents = (f: number, lines: LineT[]) => {
  let sink = 0;
  let tilt = 0;
  let brow = 0;
  for (const l of lines) {
    if (f < l.at - 8 || f > l.at + l.fileFrames + 12) continue;
    // brow anticipation: lift starting 6 frames before the speech onset, settle over the first word
    brow += 0.2 * bump(f, l.speechOn - 6, 16);
    const ws = WORDS_OF[l.id]?.words ?? [];
    ws.forEach((w, i) => {
      const wf = Math.max(l.speechOn, l.at + Math.round(w.start * FPS));
      const b = bump(f, wf, 7);
      sink += 4 * b;
      tilt += (i % 2 ? 1.2 : -1.2) * b;
      if (l.hot.includes(i)) brow += 0.3 * bump(f, wf - 2, 10);
    });
  }
  return { sink, tilt, brow };
};

export const addBrows = (b: [Pt, Pt], d: number): [Pt, Pt] => [[b[0][0] + d, b[0][1] + d], [b[1][0] + d, b[1][1] + d]];
