// Funny-moves library: shared types. A move is a pure function of the frame that returns a small set of
// ADDITIVE channels for a house-style character (kit rig units: ground 0, y up negative, head radius ~118,
// a standing character ~620 units tall). The performer (films/F01/anim/Performer.tsx, or any later wrapper)
// sums the channels of all active moves on top of its base pose. Moves never import a cast or a set.
import type React from "react";
import type { Arms, Expr, MouthKind, Pt } from "../../sketch/kit";

/** Leg pose for performers that draw their own legs: [dx, lift] per leg in rig units, toe = shoe tilt (deg). */
export type Legs = { back: Pt; front: Pt; toe?: number };

export type MoveFrame = {
  /** Body offset in rig units (scaled with the character). */
  dx?: number;
  dy?: number;
  /** Whole-body rotation about the feet (deg) and lean about the hips (deg, + = forward). */
  rot?: number;
  lean?: number;
  /** Multiplicative: squash < 1 = squashed (wider), > 1 = stretched (taller). scale multiplies size. */
  squash?: number;
  scale?: number;
  /** Head drop (+ = down; nods, gulps) and head tilt (deg). */
  sink?: number;
  tilt?: number;
  hatLift?: number;
  /** Face channels, added to the expression: brow raise (eye heights), eye size, lid (+ = more closed). */
  brow?: number;
  eye?: number;
  lid?: number;
  /** Multiplies the pupil size (0.5 = pin-prick pupils). */
  pupil?: number;
  /** Expression override blended in with weight exprW (0..1). */
  expr?: Partial<Expr>;
  exprW?: number;
  /** Arm pose blended in with weight armsW (0..1). */
  arms?: Arms;
  armsW?: number;
  legs?: Legs;
  /** Mouth override (wins over the expression, loses to lip sync unless `mouthOverSpeech`). */
  mouth?: MouthKind;
  mouthOverSpeech?: boolean;
  /** Drawn in head space (tilts with the head) and in rig space (over the body). */
  headFx?: React.ReactNode;
  bodyFx?: React.ReactNode;
  /** Something held in a hand (drawn at the hand, like Person's frontProp/backProp). */
  handProp?: { hand: "front" | "back"; node: React.ReactNode; over?: boolean };
  /** hold: a held punchline (no blinks, no idle, no talk accents). freeze: hold + no expression drift. */
  hold?: boolean;
  freeze?: boolean;
};

export type MoveCtx = { skin: string; seed: string };
export type Move = (f: number, ctx: MoveCtx) => MoveFrame | null;

/** Common parameters: every move starts at `at` (frame) and scales with `intensity` (1 = normal). */
export type MoveOpts = { at: number; intensity?: number };

/** Sum the channels of several moves (additive / multiplicative per channel; overrides: last one wins). */
export const combineMoves = (f: number, ctx: MoveCtx, moves: Move[]): MoveFrame => {
  const out: MoveFrame = { dx: 0, dy: 0, rot: 0, lean: 0, squash: 1, scale: 1, sink: 0, tilt: 0, hatLift: 0, brow: 0, eye: 0, lid: 0, pupil: 1 };
  const head: React.ReactNode[] = [];
  const body: React.ReactNode[] = [];
  for (const m of moves) {
    const r = m(f, ctx);
    if (!r) continue;
    out.dx! += r.dx ?? 0;
    out.dy! += r.dy ?? 0;
    out.rot! += r.rot ?? 0;
    out.lean! += r.lean ?? 0;
    out.squash! *= r.squash ?? 1;
    out.scale! *= r.scale ?? 1;
    out.sink! += r.sink ?? 0;
    out.tilt! += r.tilt ?? 0;
    out.hatLift! += r.hatLift ?? 0;
    out.brow! += r.brow ?? 0;
    out.eye! += r.eye ?? 0;
    out.lid! += r.lid ?? 0;
    out.pupil! *= r.pupil ?? 1;
    if (r.expr && (r.exprW ?? 0) > 0.001) {
      out.expr = { ...(out.expr ?? {}), ...r.expr };
      out.exprW = Math.max(out.exprW ?? 0, r.exprW ?? 0);
    }
    if (r.arms && (r.armsW ?? 0) > 0.001) {
      out.arms = r.arms;
      out.armsW = r.armsW;
    }
    if (r.legs) out.legs = r.legs;
    if (r.mouth) {
      out.mouth = r.mouth;
      out.mouthOverSpeech = r.mouthOverSpeech;
    }
    if (r.headFx) head.push(r.headFx);
    if (r.bodyFx) body.push(r.bodyFx);
    if (r.handProp) out.handProp = r.handProp;
    out.hold = out.hold || r.hold;
    out.freeze = out.freeze || r.freeze;
  }
  if (head.length) out.headFx = head;
  if (body.length) out.bodyFx = body;
  return out;
};
