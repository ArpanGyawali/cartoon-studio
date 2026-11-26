// The animated F01 performer: a Person (cast/Person.tsx) with a life. Adds, all keyed to global film frames:
//  - lip sync from the line's Rhubarb JSON (by `speaker` or explicit `lines`), placed by timing.ts
//  - seeded automatic blinks (never during a held punchline / freeze)
//  - brow anticipation before each of its lines and before every `take` expression key
//  - eased expression changes (exprKeys), arm changes (armKeys), posture changes (poseKeys)
//  - talk accents (head dips on word onsets, brow lifts on key words), breathing idle and a slow sway
//  - travel along a path with a walk / slide / tiptoe gait (own legs), facing flips
//  - any number of funny moves (rigs/moves) layered on top
import React from "react";
import type { Expr } from "../../../sketch/kit";
import { blink } from "../../../lib/springs";
import { blinkV2 } from "../../../lib/look";
import { CAM_V2 } from "../../../rigs/moves/camera";
import { PerformerLight } from "./look";
import { clamp01, EASE, gaitLegs, lerp, combineMoves, seedNum, type EaseName, type Legs, type Move } from "../../../rigs/moves";
import { Person, type CastMember, type PersonProps } from "../cast/Person";
import { useFilmFrame } from "./clock";
import { addBrows, armsAt, exprAt, linesOf, mixArms, mixExpr, speechAt, takeAnticipation, talkAccents, type ArmKey, type ArmsX, type ExprKey, type MouthStyle } from "./face";

export type Gait = "walk" | "slide" | "tiptoe" | "none";
/** Travel key: from `at`, go to (x, y) over `dur` frames with `gait`. y defaults to the previous y. */
export type PathKey = { at: number; x: number; y?: number; dur?: number; ease?: EaseName; gait?: Gait };
/** Posture key: lean / rot / sink / dy (rig units) / stance, eased over `dur`. stance switches at `at`. */
export type Posture = { lean?: number; rot?: number; sink?: number; dy?: number; stance?: "stand" | "sit" };
export type PoseKey = { at: number; p: Posture; dur?: number; ease?: EaseName };

type Slot = React.ReactNode | ((f: number) => React.ReactNode);
const slot = (s: Slot | undefined, f: number) => (typeof s === "function" ? s(f) : s);

export type PerformerProps = Omit<PersonProps, "e" | "arms" | "mouth" | "legs" | "frontProp" | "backProp" | "between" | "behind" | "headOverlay" | "f" | "x" | "y"> & {
  c: CastMember;
  x: number;
  y: number;
  /** Facing, or facing keys [[frame, 1 | -1], ...] (flips with a 3-frame squash). */
  f?: 1 | -1 | [number, 1 | -1][];
  /** One expression, or keys (eased; `take: true` adds brow anticipation and a pop). */
  e: Expr | ExprKey[];
  arms: ArmsX | ArmKey[];
  /** Lip sync: every line of this timing.ts speaker, or explicit line ids. */
  speaker?: string;
  lines?: string[];
  mouthStyle?: MouthStyle;
  /** Blink seed (default: speaker or a fixed seed). blink=false turns blinks off. */
  seed?: string;
  blinks?: boolean;
  moves?: Move[];
  path?: PathKey[];
  pose?: PoseKey[];
  /** Breathing / sway amount (1 = default, 0 = still). */
  idle?: number;
  /** Talk accents amount (1 = default). */
  accents?: number;
  frontProp?: Slot;
  backProp?: Slot;
  between?: Slot;
  behind?: Slot;
  headOverlay?: Slot;
  /** Look v2.1 floor contact shadow (default on; turn off when the feet are hidden behind furniture or off a surface). */
  shadow?: boolean;
  /** Hidden outside [from, to) (global frames). */
  from?: number;
  to?: number;
};

const pathAt = (f: number, x0: number, y0: number, keys: PathKey[]) => {
  let x = x0;
  let y = y0;
  let moving = 0;
  let gait: Gait = "none";
  for (const k of keys) {
    if (f < k.at) break;
    const d = k.dur ?? 20;
    const t = d <= 0 ? 1 : EASE[k.ease ?? "smooth"](clamp01((f - k.at) / d));
    const nx = lerp(x, k.x, t);
    const ny = lerp(y, k.y ?? y, t);
    if (f < k.at + d) {
      moving = Math.sin(clamp01((f - k.at) / d) * Math.PI);
      gait = k.gait ?? "walk";
    }
    x = nx;
    y = ny;
  }
  return { x, y, moving, gait };
};

const poseAt = (f: number, keys: PoseKey[]) => {
  const p = { lean: 0, rot: 0, sink: 0, dy: 0 };
  let stance: "stand" | "sit" | undefined;
  for (const k of keys) {
    if (f < k.at) break;
    const d = k.dur ?? 8;
    const t = d <= 0 ? 1 : EASE[k.ease ?? "settle"](clamp01((f - k.at) / d));
    p.lean = lerp(p.lean, k.p.lean ?? p.lean, t);
    p.rot = lerp(p.rot, k.p.rot ?? p.rot, t);
    p.sink = lerp(p.sink, k.p.sink ?? p.sink, t);
    p.dy = lerp(p.dy, k.p.dy ?? p.dy, t);
    if (k.p.stance) stance = k.p.stance;
  }
  return { ...p, stance };
};

export const Performer: React.FC<PerformerProps> = (props) => {
  const f = useFilmFrame();
  const { c, x, y, s, f: facing = 1, e, arms, speaker, lines: lineIds, mouthStyle = "plain", seed, blinks = true, moves = [], path = [], pose = [], idle = 1, accents = 1, frontProp, backProp, between, behind, headOverlay, from, to, shadow: _shadow, stance: stance0 = "stand", lean: lean0 = 0, sink: sink0 = 0, rot: rot0 = 0, squash: squash0 = 1, hatLift: hatLift0 = 0, ...rest } = props;
  if ((from !== undefined && f < from) || (to !== undefined && f >= to)) return null;
  const sd = seed ?? speaker ?? "performer";
  const ph = seedNum(sd);

  // facing (with a quick squash on each flip)
  let fc: 1 | -1 = 1;
  let flip = 0;
  if (Array.isArray(facing)) {
    fc = facing[0]?.[1] ?? 1;
    for (const [at, v] of facing) {
      if (f >= at) fc = v;
      const d = f - at;
      if (d >= -2 && d < 3) flip = Math.max(flip, 1 - Math.abs(d) / 3);
    }
  } else fc = facing;

  // base expression, arms, posture, path
  const ekeys: ExprKey[] = Array.isArray(e) ? e : [{ at: -1e9, e }];
  let ex = exprAt(f, ekeys);
  const akeys: ArmKey[] = Array.isArray(arms) ? arms : [{ at: -1e9, a: arms }];
  let ar = armsAt(f, akeys);
  const ps = poseAt(f, pose);
  const pa = pathAt(f, x, y, path);

  // moves
  const mv = combineMoves(f, { skin: c.look.skin, seed: sd }, moves);
  const still = mv.hold || mv.freeze;
  if (mv.expr && mv.exprW) ex = mixExpr(ex, { ...ex, ...mv.expr }, mv.exprW);
  if (mv.arms && mv.armsW) ar = mixArms(ar, mv.arms, mv.armsW);

  // speech
  const lines = linesOf(speaker, lineIds);
  const sp = speechAt(f, lines, mouthStyle);
  const acc = still ? { sink: 0, tilt: 0, brow: 0 } : talkAccents(f, lines);

  // idle: breathing (squash) and a slow sway (lean)
  const idl = still ? 0 : idle;
  const breathe = 1 + 0.009 * idl * Math.sin((f / 80) * 2 * Math.PI + ph * 6);
  const sway = 0.7 * idl * Math.sin((f / 140) * 2 * Math.PI + ph * 3);

  // gait
  let legs: Legs | undefined = mv.legs;
  let gaitDy = 0;
  let gaitRot = 0;
  let gaitLean = 0;
  if (pa.moving > 0.02 && pa.gait !== "none") {
    const k = s * (c.height ?? 1);
    const phase = (pa.x / k / 62) * Math.PI;
    if (pa.gait === "walk") {
      legs = legs ?? gaitLegs(phase, 30 * pa.moving, 26 * pa.moving);
      gaitDy = -9 * Math.abs(Math.sin(phase)) * pa.moving;
      gaitRot = 2.2 * Math.sin(phase) * pa.moving;
      gaitLean = 4 * pa.moving;
    } else if (pa.gait === "tiptoe") {
      legs = legs ?? gaitLegs(phase, 20 * pa.moving, 44 * pa.moving, -22 * pa.moving);
      gaitDy = (-16 - 8 * Math.abs(Math.sin(phase))) * pa.moving;
      gaitLean = 7 * pa.moving;
    } else if (pa.gait === "slide") {
      gaitLean = -7 * pa.moving;
      gaitDy = -3 * Math.sin(phase * 0.5) * pa.moving;
    }
  }

  // face channels
  const anticip = takeAnticipation(f, ekeys);
  const brow = mv.brow! + acc.brow * accents + anticip;
  let lid = clamp01(ex.lid + mv.lid!);
  // look v2.1: blinks every 0.6-2.3 s plus one on every expression swap
  if (blinks && !still && lid < 0.85) lid = Math.max(lid, CAM_V2 ? blinkV2(f, sd, ekeys.filter((k) => k.at > -1e8).map((k) => k.at)) : blink(f, 30, sd));
  const face: Expr = {
    ...ex,
    lid,
    eyeScale: ex.eyeScale + mv.eye!,
    pupilScale: ex.pupilScale * mv.pupil!,
    brows: addBrows(ex.brows, brow),
    tilt: ex.tilt + mv.tilt! + acc.tilt * accents,
  };
  const mouth = mv.mouth && (mv.mouthOverSpeech || !sp?.mouth) ? mv.mouth : sp?.mouth;

  // placement
  const kk = s * (c.height ?? 1);
  const sc = s * mv.scale!;
  const px = pa.x + fc * mv.dx! * kk;
  const py = pa.y + (mv.dy! + ps.dy + gaitDy) * kk;
  const hp = mv.handProp;
  const fp = hp?.hand === "front" ? hp.node : slot(frontProp, f);
  const bp = hp?.hand === "back" ? hp.node : slot(backProp, f);
  const fxBody = mv.bodyFx ? <g>{React.Children.toArray(mv.bodyFx as React.ReactNode)}</g> : null;
  const fxHead = mv.headFx ? <g>{React.Children.toArray(mv.headFx as React.ReactNode)}</g> : null;
  const ho = slot(headOverlay, f);

  return (
    <PerformerLight x={pa.x} y={pa.y} k={kk} sc={mv.scale!} lifted={-(mv.dy! + ps.dy + gaitDy) * kk} shadow={props.shadow}>
    <Person
      {...rest}
      c={c}
      x={px}
      y={py}
      s={sc}
      f={fc}
      e={face}
      mouth={mouth}
      stance={ps.stance ?? stance0}
      arms={ar}
      legs={legs}
      lean={lean0 + ps.lean + mv.lean! + sway + gaitLean}
      rot={rot0 + ps.rot + mv.rot! + gaitRot}
      sink={sink0 + ps.sink + mv.sink! + acc.sink * accents}
      squash={squash0 * breathe * mv.squash! * (1 - 0.12 * flip)}
      hatLift={hatLift0 + mv.hatLift!}
      frontProp={fp}
      backProp={bp}
      propOver={hp?.hand === "front" ? hp.over : rest.propOver}
      backPropOver={hp?.hand === "back" ? hp.over : rest.backPropOver}
      between={<>{slot(between, f)}{fxBody}</>}
      behind={slot(behind, f)}
      headOverlay={ho || fxHead ? <>{ho}{fxHead}</> : undefined}
    />
    </PerformerLight>
  );
};
