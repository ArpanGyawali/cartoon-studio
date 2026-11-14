// The Emu: recurring guest (Case #001 onwards). Flat SVG rig, 6 parts: far leg, shaggy body,
// blue-skinned neck, head (big deadpan eye, flat beak, jaw), near leg, tail tuft.
// Actions: stand, walk, run, peck, chew, look, scatter; plus pop-up / duck-down out of the wheat.
// Comedy note: the face NEVER changes. Even when scattering, the eye stays half-lidded and bored.
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { palette } from "../../theme";
import { add, ik2, pt, smoothPath, taperedOutline, type Pt } from "../../lib/geometry";
import { impactSquash, lerp, SPRINGS } from "../../lib/springs";
import { inked, RigFrame, type RigPlacement } from "../RigFrame";

export type EmuAction = "stand" | "walk" | "run" | "peck" | "chew" | "look" | "scatter";

const C = {
  feather: "#5B4A3C",
  featherDark: "#3F332A",
  featherLight: "#7A6652",
  neck: "#7FA6B8",
  neckDark: "#5F8798",
  head: "#3A2F28",
  beak: "#4A4440",
  beakLight: "#6E6660",
  leg: "#7A746A",
  iris: "#C2702E",
};

export const EMU_HEIGHT = 640;
const BOUNDS: [number, number, number, number] = [-280, -720, 600, 740];
const POP_DEPTH = 680;
/** Head drawn larger than life: the big-eyed deadpan face must read at phone size. */
const HEAD_SCALE = 1.5;

export type EmuProps = RigPlacement & {
  action?: EmuAction;
  /** Pupil direction -1..1 ("look" also turns the head). */
  lookAt?: Pt;
  /** Frame (relative) she pops UP out of the wheat. If set without `popDown`, she starts hidden. */
  popUp?: number;
  /** Frame (relative) she ducks DOWN into the wheat. */
  popDown?: number;
  /** A wheat stalk in the beak (chewing). Defaults on for "chew". */
  stalk?: boolean;
  /** Phase/variety seed so a flock doesn't move in lockstep. */
  seed?: string | number;
  /** Eyelid 0 (wide) .. 1 (shut). Deadpan default 0.5. */
  lid?: number;
  /** Frames (relative) of slow, unbothered blinks (6 down, 5 shut, 7 up). */
  slowBlinks?: number[];
};

const springAtF = (f: number, fps: number, cfg: keyof typeof SPRINGS) =>
  f <= 0 ? 0 : spring({ frame: f, fps, config: SPRINGS[cfg] });

/** Shaggy body outline: smooth back, zigzag feather hem that jiggles. */
const bodyPath = (frame: number, seed: string | number, fluff: number) => {
  const top = "M 104 -300 C 104 -382 24 -414 -58 -400 C -122 -390 -166 -344 -162 -298";
  let hem = "";
  const n = 12;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const x = lerp(-162, 100, u);
    const baseY = lerp(-262, -258, u) + Math.sin(u * Math.PI) * 22;
    const spike = i % 2 === 0 ? 0 : 26 * fluff;
    const wob = noise2D(`${seed}-hem`, i * 0.7, frame / 9) * 6 * fluff;
    hem += ` L ${x.toFixed(1)} ${(baseY + spike + wob).toFixed(1)}`;
  }
  return `${top}${hem} C 112 -260 106 -280 104 -300 Z`;
};

const EmuLeg: React.FC<{ hip: Pt; foot: Pt; near: boolean }> = ({ hip, foot, near }) => {
  const { elbow: ankle, hand: f } = ik2(hip, foot, 128, 126, 1);
  const spine = [hip, pt(lerp(hip.x, ankle.x, 0.5), lerp(hip.y, ankle.y, 0.5)), ankle, pt(lerp(ankle.x, f.x, 0.5), lerp(ankle.y, f.y, 0.5)), f];
  return (
    <g>
      <path d={taperedOutline(spine, near ? 24 : 20, near ? 13 : 11, true)} {...inked(near ? C.leg : "#615C54")} />
      <circle cx={ankle.x} cy={ankle.y} r={near ? 11 : 9} {...inked(near ? C.leg : "#615C54", 3)} />
      {/* three forward toes */}
      <g stroke={palette.ink} strokeLinecap="round">
        {[
          [34, 2],
          [26, -10],
          [-14, -2],
        ].map(([dx, dy], i) => (
          <g key={i}>
            <path d={`M ${f.x} ${f.y} L ${f.x + dx} ${f.y + dy}`} strokeWidth={13} />
            <path d={`M ${f.x} ${f.y} L ${f.x + dx} ${f.y + dy}`} stroke={near ? C.leg : "#615C54"} strokeWidth={6} />
          </g>
        ))}
      </g>
    </g>
  );
};

export const Emu: React.FC<EmuProps> = ({
  action = "stand",
  lookAt = { x: 0.3, y: 0 },
  popUp,
  popDown,
  stalk,
  seed = "emu",
  lid = 0.5,
  slowBlinks = [],
  ...placement
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipId = `emueye${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const ph0 = random(`${seed}-phase`);
  const t = frame / fps;

  const moving = action === "walk" || action === "run" || action === "scatter";
  const fast = action === "run" || action === "scatter";
  const strideRate = fast ? 2.6 : 1.3; // strides per second
  const cycle = t * strideRate + ph0;
  const STRIDE = fast ? 210 : 110;
  const stance = fast ? 0.42 : 0.6;
  const gait = (offset: number) => {
    const ph = (((cycle + offset) % 1) + 1) % 1;
    if (ph < stance) return { dx: STRIDE / 2 - (STRIDE * ph) / stance, lift: 0 };
    const q = (ph - stance) / (1 - stance);
    const e = q * q * (3 - 2 * q);
    return { dx: -STRIDE / 2 + STRIDE * e, lift: Math.sin(Math.PI * q) * (fast ? 70 : 34) };
  };

  // body motion
  const bob = moving ? -Math.abs(Math.sin(cycle * Math.PI * 2)) * (fast ? 16 : 7) : Math.sin(t * 2) * 2;
  const pitch = fast ? 14 : action === "peck" ? 6 : 0;
  const fluff = action === "scatter" ? 1.5 : fast ? 1.2 : 1;
  const hop = action === "scatter" ? -Math.max(0, Math.sin(cycle * Math.PI * 2 + 1)) * 18 : 0;

  // head target (relative to body), neck spine from the chest
  let head = pt(126, -592);
  let headRot = 0;
  if (moving) {
    const thrust = Math.sin(cycle * Math.PI * 4) * (fast ? 10 : 14);
    head = fast ? pt(196 + thrust, -520) : pt(136 + thrust, -588);
    headRot = fast ? 10 : 0;
  }
  if (action === "peck") {
    const pc = ((t * 0.9 + ph0) % 1 + 1) % 1; // one peck per ~1.1 s
    const down = pc < 0.18 ? pc / 0.18 : pc < 0.34 ? 1 : pc < 0.6 ? 1 - (pc - 0.34) / 0.26 : 0;
    const e = down * down * (3 - 2 * down);
    head = pt(lerp(126, 196, e), lerp(-592, -70, e));
    headRot = lerp(0, 58, e);
  }
  if (action === "look") {
    // a slow, suspicious head turn with a little pull-back
    head = pt(112 + lookAt.x * 10, -600 + lookAt.y * 8);
    headRot = lookAt.x * -6 + noise2D(`${seed}-look`, t * 0.6, 0) * 3;
  }
  const chewing = action === "chew";
  if (chewing) {
    head = pt(128, -594 + Math.sin(t * 9) * 2);
    headRot = Math.sin(t * 4.5) * 4;
  }
  const jaw = chewing ? Math.max(0, Math.sin(t * 9)) * 16 : 0;
  const showStalk = stalk ?? chewing;
  const sway = noise2D(`${seed}-sway`, t * 0.5, 0) * 4;
  head = add(head, pt(sway, 0));

  const N0 = pt(76, -366);
  const c1 = pt(lerp(N0.x, head.x, 0.2) + 26, lerp(N0.y, head.y, 0.35));
  const c2 = pt(lerp(N0.x, head.x, 0.6) - 18, lerp(N0.y, head.y, 0.75));
  const neckPts: Pt[] = [];
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    const a = (1 - u) ** 3;
    const b = 3 * (1 - u) ** 2 * u;
    const c = 3 * (1 - u) * u * u;
    const d = u ** 3;
    neckPts.push(pt(a * N0.x + b * c1.x + c * c2.x + d * head.x, a * N0.y + b * c1.y + c * c2.y + d * head.y));
  }
  const neck = taperedOutline(neckPts, 56, 34, true);

  // legs: hips under the body; feet from the gait or planted
  const hipNear = pt(34, -250);
  const hipFar = pt(4, -250);
  const gN = moving ? gait(0.5) : { dx: 0, lift: 0 };
  const gF = moving ? gait(0) : { dx: 0, lift: 0 };
  const footNear = pt(50 + gN.dx, -6 - gN.lift - bob - hop);
  const footFar = pt(4 + gF.dx, -6 - gF.lift - bob - hop);

  // pop up / duck down out of the wheat
  let popY = 0;
  let popScaleY = 1;
  if (popUp !== undefined || popDown !== undefined) {
    const startHidden = popUp !== undefined && popDown === undefined;
    const dn = popDown !== undefined ? springAtF(frame - popDown, fps, "snap") : 0;
    const up = popUp !== undefined ? springAtF(frame - popUp, fps, "pop") : 0;
    const hidden = (startHidden ? 1 : 0) + dn - up;
    popY = POP_DEPTH * Math.max(-0.08, hidden);
    // stretch while rising, squash when she lands
    if (popUp !== undefined && frame >= popUp) {
      const f = frame - popUp;
      popScaleY = f < 5 ? 1 + 0.18 * (1 - f / 5) : impactSquash(frame, popUp + 5, { depth: 0.14 });
    }
  }

  const blinkF = (frame + Math.floor(ph0 * 97)) % 110;
  let slow = 0;
  for (const b of slowBlinks) {
    const t = frame - b;
    if (t >= 0 && t < 6) slow = Math.max(slow, t / 6);
    else if (t >= 6 && t < 11) slow = 1;
    else if (t >= 11 && t < 18) slow = Math.max(slow, 1 - (t - 11) / 7);
  }
  const lidNow = Math.max(slowBlinks.length ? lid : blinkF < 4 ? 1 : lid, lid + (1 - lid) * slow);

  const body = bodyPath(frame, seed, fluff);

  return (
    <RigFrame {...placement} bounds={BOUNDS} name="Emu">
      <g transform={`translate(0 ${popY}) scale(${1 / popScaleY} ${popScaleY})`}>
        <EmuLeg hip={hipFar} foot={footFar} near={false} />
        <g transform={`translate(0 ${bob + hop}) rotate(${pitch} 0 -300)`}>
          {/* neck behind the body's chest feathers */}
          <path d={neck} {...inked(C.neck)} />
          <path d={smoothPath(neckPts.slice(1, 6).map((q, i) => add(q, pt(i % 2 ? 6 : -6, 0))))} fill="none" stroke={C.neckDark} strokeWidth={4} strokeLinecap="round" />
          {/* tail tuft */}
          <path d="M -150 -316 L -196 -330 L -170 -300 L -204 -296 L -164 -282 Z" {...inked(C.featherDark)} />
          <path d={body} {...inked(C.feather)} />
          <path d="M -110 -372 Q -40 -392 40 -366" fill="none" stroke={C.featherLight} strokeWidth={5} strokeLinecap="round" />
          <path d="M -130 -330 Q -50 -350 30 -328" fill="none" stroke={C.featherDark} strokeWidth={5} strokeLinecap="round" />
          <path d="M -120 -292 Q -40 -306 50 -290" fill="none" stroke={C.featherDark} strokeWidth={4} strokeLinecap="round" />
          {/* ruff where the neck meets the body */}
          <path d="M 54 -352 L 70 -392 L 80 -356 L 98 -384 L 100 -340 Z" {...inked(C.feather)} />
          {/* head */}
          <g transform={`translate(${head.x} ${head.y}) rotate(${headRot}) scale(${HEAD_SCALE})`}>
            {/* lower jaw (chews) */}
            <g transform={`rotate(${jaw} 20 4)`}>
              <path d="M 18 2 C 34 6 50 8 58 6 C 52 14 34 16 18 12 Z" {...inked(C.beakLight, 3.5)} />
            </g>
            {showStalk ? (
              <g transform={`rotate(${Math.sin(t * 9) * 6 + 8} 40 8)`}>
                <path d="M 40 8 L 118 -6" stroke={palette.ink} strokeWidth={7} strokeLinecap="round" />
                <path d="M 40 8 L 118 -6" stroke="#E3B54F" strokeWidth={3.5} strokeLinecap="round" />
                {/* wheat ear: slim head with paired grains and a few awns */}
                <g transform="translate(116 -6) rotate(-10)">
                  {[0, 1, 2, 3].map((k) => (
                    <g key={k}>
                      <ellipse cx={6 + k * 9} cy={-4} rx={6} ry={3.6} transform={`rotate(-28 ${6 + k * 9} -4)`} {...inked("#E3B54F", 2.5)} />
                      <ellipse cx={6 + k * 9} cy={4} rx={6} ry={3.6} transform={`rotate(28 ${6 + k * 9} 4)`} {...inked("#D9A33A", 2.5)} />
                      <path d={`M ${9 + k * 9} -6 L ${17 + k * 9} -16`} stroke={palette.ink} strokeWidth={2} strokeLinecap="round" />
                    </g>
                  ))}
                  <path d="M 40 0 L 52 -6" stroke={palette.ink} strokeWidth={2} strokeLinecap="round" />
                </g>
              </g>
            ) : null}
            <path d="M -30 0 C -32 -30 -10 -38 8 -36 C 30 -34 40 -18 38 2 C 34 22 6 30 -12 26 C -28 22 -30 12 -30 0 Z" {...inked(C.head)} />
            {/* scruffy crown */}
            <path d="M -18 -32 L -24 -50 L -8 -38 L -2 -54 L 6 -38 L 20 -48 L 16 -32 Z" {...inked(C.head, 3)} />
            {/* upper beak, flat and wide */}
            <path d="M 16 -10 C 36 -14 54 -8 62 2 C 52 8 34 8 16 6 Z" {...inked(C.beak, 3.5)} />
            <circle cx={50} cy={-4} r={2.5} fill={palette.ink} />
            {/* the big deadpan eye */}
            <circle cx={2} cy={-8} r={17} fill={palette.paper} stroke={palette.ink} strokeWidth={4} />
            <circle cx={2 + lookAt.x * 5} cy={-8 + lookAt.y * 4} r={9.5} fill={C.iris} />
            <circle cx={2 + lookAt.x * 6} cy={-8 + lookAt.y * 4} r={4.2} fill={palette.ink} />
            <circle cx={5 + lookAt.x * 6} cy={-12 + lookAt.y * 4} r={2} fill={palette.paper} />
            <defs>
              <clipPath id={clipId}>
                <circle cx={2} cy={-8} r={17} />
              </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>
              <rect x={-20} y={-30} width={44} height={5 + 34 * lidNow} fill={C.head} />
              <path d={`M -20 ${-25 + 34 * lidNow} L 24 ${-25 + 34 * lidNow}`} stroke={palette.ink} strokeWidth={4} />
            </g>
            <circle cx={2} cy={-8} r={17} fill="none" stroke={palette.ink} strokeWidth={4} />
          </g>
        </g>
        <EmuLeg hip={hipNear} foot={footNear} near />
      </g>
    </RigFrame>
  );
};

