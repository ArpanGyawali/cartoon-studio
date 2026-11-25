// Cold open rows 1-2 (and the first 20 frames of row 3): the screw, the handle comes off, his own face in the brass.
import React from "react";
import { Cam, Marks } from "../../../../sets/f01/common";
import { STAIR, ServiceStair } from "../../../../sets/f01/ServiceStair";
import { INK, inked } from "../../../../sketch/kit";
import { bump, cut, lerp, noise, push, punchIn, ramp, shake, sweatDrop, wobble, punchlineHold, freeze } from "../../../../rigs/moves";
import { X, xp, at } from "../../cast/Person";
import { PERUGGIA } from "../../cast/cast";
import { Bundle, Screwdriver } from "../../props";
import { rowFrom, useFilmFrame } from "../../anim/clock";
import type { ArmsX } from "../../anim/face";
import { reachFront } from "../../anim/ik";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";

const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

const R1 = rowFrom("1");
const R2 = rowFrom("2");
const R3 = rowFrom("3");
export const HANDLE_END = R3 + 20; // doorGag.tsx starts here
// the squeaks: 0.4, 1.6 and 2.8 s (roughcut/sfx.ts row 1)
const TURNS = [R1 + 12, R1 + 48, R1 + 84];
const DONE = R1 + 100; // the screw is out: the proud little grin
const GRIP = R1 + 111;
const POP = R2 + 2; // clink (sfx row 2 + 0.1 s)
const LOOK = POP + 14; // he looks at the handle
const FACE = LOOK + 3; // punch to the two faces
const TRY = FACE + 22; // both try a smile
const STEPS = R3 + 5; // footsteps
/** When the handle's face blinks / he blinks (one reflection, one blink). */
const BLINK = FACE + 13;

const CAM = { cx: 1260, cy: 560, z: 1.7 };
const toStage = (x: number, y: number): [number, number] => [(x - CAM.cx) * CAM.z + 960, (y - CAM.cy) * CAM.z + 540];
const LOCK = toStage(STAIR.handle.x, STAIR.handle.y);
const SCREW: [number, number] = [LOCK[0], LOCK[1] + 92];
const P = { x: 700, y: 1240, s: 1.9, f: 1 as const, c: PERUGGIA };
const K = P.s * (PERUGGIA.height ?? 1);

/** The brass knob with his reflection in it (local units: r = 34). `reflect` 0..1, look, lid, mouth. */
const Knob: React.FC<{ reflect: number; look: [number, number]; lid: number; mouth: "worry" | "grin" | "wobble"; drop: number; brow?: number }> = ({ reflect, look, lid, mouth, drop, brow = 0 }) => (
  <g>
    <circle r={34} {...inked("#E0B850", 4.5)} />
    <path d="M -24 18 A 30 30 0 0 0 26 14" {...st(5, "#B98F33")} opacity={0.7} />
    <g opacity={reflect}>
      <ellipse cx={1} cy={2} rx={25} ry={24} fill="#E7B97E" opacity={0.55} />
      <path d="M -24 -6 Q -22 -28 2 -27 Q 24 -27 26 -6 Q 14 -18 0 -17 Q -14 -18 -24 -6 Z" fill="#3A2A20" />
      {[-9, 9].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={-4} rx={7} ry={8} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
          <circle cx={x + look[0] * 3} cy={-4 + look[1] * 4} r={2.7} fill={INK} />
          {lid > 0.05 ? <path d={`M ${x - 7.5} -4 A 7.5 8.5 0 0 1 ${x + 7.5} -4 ${lid > 0.6 ? "Z" : ""}`} fill={lid > 0.6 ? "#DFAE76" : "none"} stroke={INK} strokeWidth={2} /> : null}
          {lid > 0.6 ? <ellipse cx={x} cy={-4} rx={7.4} ry={8.4} fill="#DFAE76" /> : null}
          {lid > 0.6 ? <path d={`M ${x - 7} -2 Q ${x} 4 ${x + 7} -2`} {...st(2)} /> : null}
          <path d={`M ${x - 6} ${-16 - brow - (x < 0 ? -2 : 3)} L ${x + 6} ${-16 - brow - (x < 0 ? 3 : -2)}`} {...st(3, "#3A2A20")} />
        </g>
      ))}
      {/* the moustache and the mouth */}
      <path d="M 0 9 Q -10 4 -17 11 Q -22 10 -22 3 M 0 9 Q 10 4 17 11 Q 22 10 22 3" {...st(4, "#3A2A20")} />
      {mouth === "worry" ? <path d="M -8 18 q 4 -5 8 0 t 8 0" {...st(2.4)} /> : null}
      {mouth === "grin" ? <path d="M -10 14 Q 0 23 10 14 Z" fill="#FFFFFF" stroke={INK} strokeWidth={2} strokeLinejoin="round" /> : null}
      {mouth === "wobble" ? <path d="M -10 17 Q -5 22 0 17 T 10 15" {...st(2.4)} /> : null}
      {drop > 0 && drop < 1 ? <path transform={`translate(0 ${drop * 34})`} d="M 21 -30 C 26 -23 28 -18 21 -14 C 14 -18 16 -23 21 -30 Z" fill="#9AD4EA" stroke={INK} strokeWidth={1.8} opacity={drop > 0.85 ? (1 - drop) / 0.15 : 1} /> : null}
    </g>
    <ellipse cx={-14} cy={-17} rx={8} ry={6} fill="#FFF3C0" opacity={0.9} transform="rotate(-30 -14 -17)" />
  </g>
);

const turnOf = (f: number) => TURNS.reduce((v, t) => v + 70 * ramp(f, t, t + 16, "soft"), 0);
const shiver = (f: number) => (f < DONE ? 1 - 0.5 * ramp(f, R1 + 60, DONE) : 0);

/** The reflection's state (it does what he does). */
const reflection = (f: number) => {
  const up = ramp(f, STEPS + 2, STEPS + 9);
  return {
    look: (f < POP ? [0.2 + 0.15 * Math.sin(f / 9), 0.5 - 0.5 * ramp(f, DONE, DONE + 5)] : [-0.9 * (1 - up), lerp(0, -1, up)]) as [number, number],
    lid: Math.max(bump(f, BLINK, 7), bump(f, R1 + 33, 6), bump(f, TRY + 14, 6)),
    mouth: (f < DONE ? "worry" : f < LOOK ? "grin" : f < TRY ? "worry" : f < STEPS ? "grin" : "wobble") as "worry" | "grin" | "wobble",
    drop: f < DONE ? ((f - R1 + 12) % 40) / 40 : f > FACE ? Math.min(1, (f - FACE - 4) / 34) : 0,
    brow: 4 * ramp(f, STEPS, STEPS + 4, "pop"),
  };
};

const Thief: React.FC = () => {
  const f = useFilmFrame();
  const sh = shiver(f);
  const turn = turnOf(f);
  const twist = Math.max(0, ...TURNS.map((t) => bump(f, t, 18)));
  const ang = -14 + 2.5 * noise(f, 3, 3) * sh + 5 * twist;
  // the hand: screwdriver -> pocket -> knob -> pulled back with the knob in it
  const rad = (ang * Math.PI) / 180;
  const tip = 110 * K;
  const driver: [number, number] = [SCREW[0] - 10 - tip * Math.cos(rad) + 3 * noise(f, 9, 4) * sh, SCREW[1] - tip * Math.sin(rad) + 2 * noise(f, 12, 4) * sh];
  const pocket: [number, number] = [760, 1000];
  const knobHand: [number, number] = [LOCK[0] - 44, LOCK[1] + 4 - 10 * bump(f, GRIP + 1, POP - GRIP)];
  const out = at(P, [214, -462]);
  const a1 = ramp(f, DONE + 2, DONE + 7);
  const a2 = ramp(f, DONE + 7, GRIP, "smooth");
  const a3 = ramp(f, POP, POP + 9, "pop");
  const mixp = (p: [number, number], q: [number, number], t: number): [number, number] => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
  const hand = mixp(mixp(mixp(driver, pocket, a1), knobHand, a2), out, a3);
  const front = reachFront(P, hand, 1);
  const arms: ArmsX = { ...front, backElbow: [-40, -300], backHand: [-30, -250], backHidden: true };
  const refl = reflection(f);
  const ks = lerp(58 / 34 / K, 1.75, ramp(f, POP, POP + 14, "settle"));
  const off = lerp(30, 64, ramp(f, POP, POP + 10)) ;
  const prop = f < DONE + 5
    ? <g transform={`rotate(${ang}) scale(1 ${0.86 + 0.14 * Math.cos((turn * Math.PI) / 35)})`}><Screwdriver /></g>
    : f >= POP
      ? (
        <g transform={`rotate(${-10 + 7 * wobble(f, POP + 3, 20, 2.5)}) scale(${ks})`}>
          <path d="M 0 0 L 40 0" {...st(12)} /><path d="M 0 0 L 40 0" {...st(6, "#9A8A6A")} />
          <g transform={`translate(${off} 0)`}><Knob reflect={1} {...refl} /></g>
        </g>
      )
      : undefined;
  return (
    <Performer
      c={PERUGGIA} x={P.x} y={P.y} s={P.s} f={1} speaker="none" seed="handle" blinks={f < DONE} idle={f < POP ? 0.2 : 0.5}
      e={[
        { at: -1e9, e: xp(X.focused, { look: [1, 0.75], mouth: "grimace", sweat: true, brows: [[0.1, -0.2], [0.1, -0.2]] }) },
        { at: R1 + 36, e: xp(X.sidelong, { look: [-1, -0.2], mouth: "tiny" }) }, // a quick look over his shoulder
        { at: TURNS[1], e: xp(X.focused, { look: [1, 0.75], mouth: "grimace", sweat: true }) },
        { at: DONE, e: xp(X.triumph, { look: [1, 0.4], mouth: "grin" }), take: true }, // got it!
        { at: POP, e: xp(X.triumph, { look: [1, 0.1], mouth: "grin", lid: 0 }) },
        { at: LOOK, e: xp(X.panic, { look: [1, 0], mouth: "o", tremble: false }), take: true, dur: 4 }, // ...the handle
        { at: BLINK, e: xp(X.panic, { look: [1, 0], mouth: "wavy", tremble: false, lid: 1 }), dur: 2 },
        { at: BLINK + 4, e: xp(X.panic, { look: [1, 0], mouth: "wavy", tremble: false }), dur: 2 },
        { at: TRY, e: xp(X.casual, { look: [1, 0], mouth: "forced" }) }, // both try a smile
        { at: STEPS, e: xp(X.panic, { look: [0.1, -1], mouth: "wavy", tremble: false, pupilScale: 0.6 }), take: true, dur: 8 }, // footsteps: the eyes roll up
      ]}
      arms={arms}
      between={<g transform="translate(-60 -220) rotate(-8)"><Bundle w={180} h={260} /></g>}
      frontProp={prop}
      pose={[
        { at: -1e9, p: { lean: 0 }, dur: 0 },
        { at: POP, p: { lean: -7 }, dur: 6, ease: "pop" },
        { at: LOOK, p: { lean: 2 }, dur: 8 },
      ]}
      moves={[
        sweatDrop({ at: R1 + 70, len: 26 }),
        freeze({ at: LOOK + 2, len: 9, intensity: 0.4 }),
        punchlineHold({ at: TRY + 4, len: STEPS - TRY - 4 }),
      ]}
    />
  );
};

/** The lock plate's screw (turning), and the knob while it is still on the door. */
const Lock: React.FC = () => {
  const f = useFilmFrame();
  const w = Math.max(0, ...TURNS.map((t) => bump(f, t, 16)));
  const out = ramp(f, TURNS[0], DONE, "linear");
  const drop = ramp(f, DONE, DONE + 14, "in");
  return (
    <g>
      <rect x={LOCK[0] - 44} y={LOCK[1] - 92} width={88} height={224} rx={16} fill="#B9943F" stroke={INK} strokeWidth={4} />
      <path d={`M ${LOCK[0] - 30} ${LOCK[1] - 76} L ${LOCK[0] - 30} ${LOCK[1] + 112}`} stroke="#D9BC6A" strokeWidth={6} strokeLinecap="round" />
      <rect x={LOCK[0] - 13} y={LOCK[1] - 13} width={26} height={26} fill="#3A2E26" />
      {/* the screw: out it comes, then drops */}
      <circle cx={SCREW[0]} cy={SCREW[1]} r={9} fill="#3A2E26" />
      <g transform={`translate(${SCREW[0] - 9 * out} ${SCREW[1] + 420 * drop}) rotate(${turnOf(f) + 200 * drop})`}>
        <circle r={17} fill="#D8CFBE" stroke={INK} strokeWidth={4} />
        <path d="M -11 0 L 11 0" {...st(5)} />
      </g>
      {f < POP ? (
        <g transform={`translate(${LOCK[0] + 1.5 * noise(f, 4, 2) * w} ${LOCK[1]}) rotate(${6 * wobble(f, GRIP, 12, 2)}) scale(${58 / 34})`}><Knob reflect={1} {...reflection(f)} /></g>
      ) : null}
      {f >= POP && f < POP + 12 ? <g opacity={1 - ramp(f, POP + 6, POP + 12)}><Marks x={LOCK[0] + 10} y={LOCK[1] - 20} s={1.2 + 0.4 * ramp(f, POP, POP + 8)} rot={30} n={5} /></g> : null}
    </g>
  );
};

/** The shadow of someone coming down the stairs. */
const StairShadow: React.FC = () => {
  const f = useFilmFrame();
  const t = ramp(f, R3 - 4, HANDLE_END, "out");
  if (f < R3 - 2) return null;
  const x = lerp(-60, 420, t);
  const y = lerp(-420, 170, t) + 14 * Math.abs(Math.sin((f - R3) / 4.5));
  return (
    <g transform={`translate(${x} ${y})`} fill="#3A332E" opacity={0.42}>
      <ellipse cx={120} cy={120} rx={120} ry={115} />
      <path d="M -10 90 Q 110 -60 240 80 L 320 104 Q 300 124 240 118 L -6 120 Z" />
      <path d="M -60 760 Q -80 250 60 220 L 190 220 Q 330 260 310 760 Z" />
    </g>
  );
};

export const HandleStage: React.FC = () => (
  <Shot
    from={R1}
    to={HANDLE_END}
    set={<><Cam cx={CAM.cx} cy={CAM.cy} zoom={CAM.z}><ServiceStair handle={false} /></Cam><StairShadow /></>}
    cam={[
      cut(R1, [LOCK[0] + 26, LOCK[1] + 38, 3.5]), // ECU: the shaky screwdriver, his face in the brass
      push(R1 + 2, 30, [LOCK[0] + 6, LOCK[1] + 36, 3.2]),
      push(R1 + 30, 38, [880, 590, 1.22], "smooth"), // pull back: the stairwell, the little man, the bundle
      push(R1 + 70, 48, [910, 580, 1.34]),
      push(POP + 2, 12, [900, 540, 1.3]),
      cut(FACE, [950, 470, 1.72]), // two faces: him and him
      push(FACE + 1, STEPS - FACE, [955, 470, 1.86]),
      push(STEPS - 2, 14, [930, 480, 1.62], "smooth"),
    ]}
    camFx={[punchIn(FACE, 1.06, [955, 470], 1000), shake(POP + 1, 8, 8)]}
  >
    <Lock />
    <Thief />
  </Shot>
);
