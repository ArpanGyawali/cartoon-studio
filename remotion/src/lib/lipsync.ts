// Rhubarb Lip Sync -> mouth shapes. Rhubarb writes JSON like:
//   { "metadata": {...}, "mouthCues": [ { "start": 0.00, "end": 0.12, "value": "X" }, ... ] }
// Generate it with scripts/lipsync.sh (wav -> json, via Slurm). Shapes A-F are Rhubarb's basic
// set; X is rest. If the file was made with extended shapes, G and H are folded into the basic set.
import { useCurrentFrame, useVideoConfig } from "remotion";

export type MouthShape = "A" | "B" | "C" | "D" | "E" | "F" | "X";
export type RhubarbShape = MouthShape | "G" | "H";

export type MouthCue = { start: number; end: number; value: RhubarbShape | string };
export type RhubarbJson = {
  metadata?: { soundFile?: string; duration?: number };
  mouthCues: MouthCue[];
};

const FOLD: Record<string, MouthShape> = {
  A: "A", // closed (M, B, P)
  B: "B", // slightly open, teeth (most consonants)
  C: "C", // open (EH, AE)
  D: "D", // wide open (AA)
  E: "E", // rounded (AO, ER)
  F: "F", // puckered (UW, OW, W)
  G: "B", // F/V upper teeth on lip -> closest basic shape
  H: "C", // L, tongue up -> open
  X: "X", // rest
};

export const toMouthShape = (value: string): MouthShape => FOLD[value] ?? "X";

/** Mouth shape at a time in seconds. Binary search; cues are sorted by Rhubarb. */
export const mouthAtTime = (cues: MouthCue[], seconds: number): MouthShape => {
  let lo = 0;
  let hi = cues.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const c = cues[mid];
    if (seconds < c.start) hi = mid - 1;
    else if (seconds >= c.end) lo = mid + 1;
    else return toMouthShape(c.value);
  }
  return "X";
};

/** Mouth shape at a frame. `offsetFrames` shifts the track (positive = mouth later). */
export const mouthAtFrame = (
  data: RhubarbJson | MouthCue[],
  frame: number,
  fps: number,
  offsetFrames = 0,
): MouthShape => {
  const cues = Array.isArray(data) ? data : data.mouthCues;
  return mouthAtTime(cues, (frame - offsetFrames) / fps);
};

/** Hook form, relative to the enclosing <Sequence>. */
export const useMouth = (data: RhubarbJson | MouthCue[], offsetFrames = 0): MouthShape => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return mouthAtFrame(data, frame, fps, offsetFrames);
};

/** Validate a parsed Rhubarb file early, with a readable error. */
export const assertRhubarb = (data: unknown): RhubarbJson => {
  const d = data as RhubarbJson;
  if (!d || !Array.isArray(d.mouthCues)) {
    throw new Error("Not a Rhubarb JSON file: expected a top-level `mouthCues` array");
  }
  return d;
};
