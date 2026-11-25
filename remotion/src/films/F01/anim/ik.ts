// Arm reach for house-style characters: place a hand on a STAGE point (a door edge, a lock, a frame) and get
// kit rig-unit elbow/hand targets. Two-bone IK with the elbow bent downwards (or upwards).
import { rig, type Pt } from "../../../sketch/kit";
import type { CastMember } from "../cast/Person";

const UPPER = 135;
const LOWER = 115;

/** Stage point -> rig point for a person placed at (x, y), scale s, facing f. */
export const toRig = (p: { x: number; y: number; s: number; f?: 1 | -1; c: CastMember }, q: Pt): Pt => {
  const k = p.s * (p.c.height ?? 1);
  return [((q[0] - p.x) * (p.f ?? 1)) / k, (q[1] - p.y) / k];
};

/** Elbow for a hand target (rig units) from a shoulder; `bend` 1 = elbow down/out, -1 = up. */
export const elbowFor = (sh: Pt, hand: Pt, bend: 1 | -1 = 1): Pt => {
  const dx = hand[0] - sh[0];
  const dy = hand[1] - sh[1];
  const d = Math.max(1, Math.hypot(dx, dy));
  const reach = Math.min(d, UPPER + LOWER - 1);
  const a = (UPPER * UPPER - LOWER * LOWER + reach * reach) / (2 * reach);
  const h = Math.sqrt(Math.max(0, UPPER * UPPER - a * a));
  const ux = dx / d;
  const uy = dy / d;
  // perpendicular, chosen so the elbow drops (y +) for bend 1
  let px = -uy;
  let py = ux;
  if (py < 0) {
    px = -px;
    py = -py;
  }
  return [sh[0] + ux * a + px * h * bend, sh[1] + uy * a + py * h * bend];
};

/** Front-hand reach to a stage point: returns { frontElbow, frontHand } in rig units. */
export const reachFront = (p: { x: number; y: number; s: number; f?: 1 | -1; c: CastMember }, q: Pt, bend: 1 | -1 = 1, stance: "stand" | "sit" = "stand") => {
  const hand = toRig(p, q);
  return { frontElbow: elbowFor(rig(stance).frontShoulder, hand, bend), frontHand: hand };
};
/** Back-hand reach to a stage point. */
export const reachBack = (p: { x: number; y: number; s: number; f?: 1 | -1; c: CastMember }, q: Pt, bend: 1 | -1 = 1, stance: "stand" | "sit" = "stand") => {
  const hand = toRig(p, q);
  return { backElbow: elbowFor(rig(stance).backShoulder, hand, bend), backHand: hand };
};
