// Rows 16-19: the theft. The chief admires her; a small man walks in; she is heavy; the stairwell dismantling.
import React from "react";
import { INK, inked } from "../../../../sketch/kit";
import { bump, clamp01, cut, EASE, freeze, headTilt, impact, lerp, nod, noise, punchIn, push, ramp, shake, sweatDrop, tiptoe, tremble, walkCycle, wobble } from "../../../../rigs/moves";
import { Cam } from "../../../../sets/f01/common";
import { Canvas, MonaLisa } from "../../../../sets/f01/Paintings";
import { SalonCarre } from "../../../../sets/f01/SalonCarre";
import { ServiceStair } from "../../../../sets/f01/ServiceStair";
import { ARMS, X, xp } from "../../cast/Person";
import { CHIEF, PERUGGIA } from "../../cast/cast";
import { Bundle, Palm, Screwdriver } from "../../props";
import { TimeCard } from "../../sb/actA";
import { lineOff, lineOn, rowFrom, useFilmFrame } from "../../anim/clock";
import { elbowFor, reachBack, reachFront, toRig } from "../../anim/ik";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import { arc, bob, Burst, Card, Dust, gulp, jolt, Notes, Pop, st, W } from "./parts";
import { rig } from "../../../../sketch/kit";

const R16 = rowFrom("16");
const R17 = rowFrom("17");
const R18 = rowFrom("18");
const R19 = rowFrom("19");
const R20 = rowFrom("20");
const C16 = "r016_chief";

// ---------- row 16 (set space: the Salon at zoom 1) ----------
export const Row16: React.FC = () => {
  const f = useFilmFrame();
  const leave = lineOff(C16) + 3;
  return (
    <Shot from={R16} to={R17} clamp={false}
      set={<SalonCarre light="dawn" monaLook={[0.35, 0]} />}
      cam={[
        cut(R16, [1080, 520, 1.3]),
        push(R16 + 8, 30, [1130, 500, 1.42]),
        push(leave, R17 - leave, [1010, 480, 1.62], "smooth"), // he goes; we stay on her
      ]}
      overlay={<g><Pop f={f} at={R16 + 1} out={R16 + 44} x={0} y={0}><TimeCard text="7:20 a.m." x={70} y={70} /></Pop></g>}
    >
      <Performer c={CHIEF} x={1700} y={1053} s={1.19} f={-1} lines={[C16]} seed="chief16" mouthStyle="smile"
        path={[{ at: R16 - 14, x: 1400, dur: 20, ease: "out", gait: "walk" }, { at: leave, x: 2120, dur: 34, ease: "in", gait: "walk" }]}
        e={[
          { at: -1e9, e: xp(X.smile, { look: [1, -0.2], lid: 0.4 }) },
          { at: R16 + 5, e: xp(X.admire, { look: [1, -0.5] }) },
          { at: W(C16, "million") - 3, e: xp(X.wonder, { look: [1, -0.5], mouth: "o", sparkle: 0.6 }), take: true },
          { at: lineOff(C16), e: xp(X.dreamy, { lid: 0.7, look: [0.6, -0.2] }) },
          { at: leave, e: xp(X.smile, { look: [1, 0], mouth: "o", lid: 0.5 }) },
        ]}
        arms={ARMS.behindBack} lean={-4}
        moves={[(ff) => ({ dy: ff < leave && ff > R16 + 6 ? -7 * Math.abs(Math.sin((ff - R16) * 0.11)) : 0 }), headTilt({ at: lineOn(C16) + 6, deg: -6, len: 40 }), nod({ at: W(C16, "half"), len: 12 })]} />
      <Notes f={f} from={leave} to={R17} x={1420 + 8 * Math.max(0, f - leave)} y={430} s={0.9} />
    </Shot>
  );
};

// ---------- row 17: she glances. He glances back. ----------
const STOPS = R17 + 50; // he arrives below her
const HER1 = R17 + 56; // close on her: the glance
const HIM1 = R17 + 88; // he glances back
const HER2 = R17 + 116; // her: to us
const HIM2 = R17 + 134; // rubs his hands
export const Row17: React.FC = () => {
  const f = useFilmFrame();
  const lookX = lerp(lerp(0.35, -1, ramp(f, HER1 + 8, HER1 + 14, "pop")), 0.25, ramp(f, HER2 + 3, HER2 + 9, "pop"));
  const lookY = lerp(0.5 * ramp(f, HER1 + 8, HER1 + 14), 0, ramp(f, HER2 + 3, HER2 + 9));
  const lids = f >= HER2 ? lerp(0.25, 0.75, ramp(f, HER2 + 9, HER2 + 14)) : 0.25 + 0.3 * bump(f, HER1 + 4, 8);
  const rub = f >= HIM2 ? Math.sin(f * 0.9) : 0;
  return (
    <Shot from={R17} to={R18} clamp={false}
      set={
        <g>
          <SalonCarre light="dawn" spot="mona" monaLook={[0.35, 0]} />
          {/* the animated face over the set's still one (same place, same size) */}
          <MonaLisa cx={960} cy={470} w={200} frame="none" look={[lookX, lookY]} lids={lids} />
          <path d="M 500 -100 L 760 -100 L 1100 1000 L 640 1000 Z" fill="#FFF1C2" opacity={0.12} />
        </g>
      }
      cam={[
        cut(R17, [800, 560, 1.28]),
        push(R17 + 6, STOPS - R17, [760, 540, 1.42], "smooth"),
        cut(HER1, [960, 420, 4.0]), // her
        push(HER1 + 1, HIM1 - HER1, [958, 418, 4.4]),
        cut(HIM1, [700, 560, 2.3]), // him
        push(HIM1 + 1, HER2 - HIM1, [704, 558, 2.45]),
        cut(HER2, [960, 418, 4.4]),
        push(HER2 + 1, HIM2 - HER2, [960, 416, 4.6]),
        cut(HIM2, [800, 540, 1.55]),
        push(HIM2 + 1, R18 - HIM2, [830, 530, 1.62]),
      ]}
    >
      <Performer c={PERUGGIA} x={40} y={1050} s={1.25} f={1} seed="per17"
        path={[{ at: R17, x: 690, dur: STOPS - R17, ease: "soft", gait: "none" }, { at: HIM2 + 2, x: 800, dur: 12, ease: "out", gait: "walk" }]}
        e={[
          { at: -1e9, e: xp(X.sidelong, { look: [1, -0.2], mouth: "tiny", sweat: false }) },
          { at: STOPS, e: xp(X.wonder, { look: [1, -0.7], mouth: "o", sparkle: 0 }), take: true },
          { at: HIM1, e: xp(X.wonder, { look: [1, -0.7], mouth: "o", sparkle: 0 }) },
          { at: HIM1 + 6, e: xp(X.sidelong, { look: [-0.9, 0.1], mouth: "flat", lid: 0.1 }), dur: 4 }, // who, me?
          { at: HIM1 + 16, e: xp(X.casual, { look: [1, -0.75], mouth: "forced", sweat: true }), take: true },
          { at: HIM2, e: xp(X.focused, { look: [1, -0.6], lid: 0.25, mouth: "smirk" }) },
        ]}
        arms={[
          { at: -1e9, a: ARMS.down },
          { at: HIM1 + 16, a: { ...ARMS.down, frontElbow: [120, -330], frontHand: [150, -430] } },
          { at: HIM2, a: { frontElbow: [120, -280], frontHand: [130, -330], backElbow: [70, -270], backHand: [118, -320] }, dur: 5 },
        ]}
        frontProp={f >= HIM1 + 16 && f < HIM2 ? <g transform="scale(0.85)"><Palm a={18 * Math.sin(f * 0.8)} skin="#D7A276" /></g> : undefined} propOver
        moves={[
          tiptoe({ at: R17, len: STOPS - R17, steps: 2.4 }),
          gulp(HIM1 + 11),
          jolt({ at: HIM1 + 5, intensity: 0.35 }),
          (ff) => (ff >= HIM2 + 2 ? { dx: 0, sink: 4 * Math.abs(rub), dy: -3 * Math.abs(rub) } : null),
        ]} />
    </Shot>
  );
};

// ---------- row 18: two hundred pounds ----------
const N18 = "r018_narrator";
const LIFT = R18 + 5;
const WEIGHT = LIFT + 7; // the creak (sfx +9): the whole weight arrives
const FOLD = W(N18, "box") - 2; // "with the box": he folds in half
const BW = 235;
const BH = BW * 1.45;
const BOXH = BH + 2 * (0.13 + 0.08) * BW;
const P18 = { s: 1.5, y: 1370 };
export const Row18: React.FC = () => {
  const f = useFilmFrame();
  // stagger: right, left, right (an unsteady walk under a wardrobe)
  const x = 960
    + 190 * ramp(f, WEIGHT + 24, WEIGHT + 50, "smooth")
    - 370 * ramp(f, WEIGHT + 54, WEIGHT + 92, "smooth")
    + 190 * ramp(f, WEIGHT + 96, FOLD - 4, "smooth");
  const staggering = f > WEIGHT + 22 && f < FOLD - 4;
  const step = staggering ? Math.abs(Math.sin(f * 0.34)) : 0;
  const drop = 96 * ramp(f, WEIGHT, WEIGHT + 6, "in") + 14 * wobble(f, WEIGHT + 6, 22, 2) + 12 * step;
  const strain = f >= WEIGHT ? 3 * noise(f, 3, 5) : 0;
  const fold = ramp(f, FOLD, FOLD + 7, "in");
  const foldW = wobble(f, FOLD + 7, 24, 2);
  const unhook = -26 * ramp(f, LIFT, LIFT + 5, "pop") * (1 - ramp(f, WEIGHT, WEIGHT + 4));
  const py = P18.y + drop + 96 * fold;
  const boxCy = lerp(466, 470, 0) + unhook + drop + 150 * fold + 10 * foldW;
  const rotB = strain * 0.35 + (staggering ? 6 * Math.sin((f - WEIGHT) * 0.09) : 0) * (1 - fold) - 4 * fold;
  const bottom = boxCy + BOXH / 2;
  const p = { x, y: py, s: P18.s, f: 1 as const, c: PERUGGIA };
  const hf = toRig(p, [x + 112, bottom - 26]);
  const hb = toRig(p, [x - 112, bottom - 26]);
  const R = rig("stand");
  const arms = {
    frontElbow: ((): [number, number] => { const e = elbowFor(R.frontShoulder, hf, 1); return [Math.max(e[0], hf[0] + 34), e[1] + 30]; })(),
    frontHand: hf,
    backElbow: [hb[0] - 60, hb[1] + 120] as [number, number],
    backHand: hb,
  };
  const sq = 1 - 0.05 * ramp(f, WEIGHT, WEIGHT + 5) - 0.1 * fold;
  return (
    <Shot from={R18} to={R19} clamp={false}
      set={<g><rect x={-600} y={1000} width={3200} height={700} fill="#CFA878" /><SalonCarre spot="empty" light="dawn" /></g>}
      cam={[
        cut(R18, [960, 500, 1.22]),
        push(R18 + 1, WEIGHT - R18, [960, 510, 1.26]),
        push(WEIGHT + 2, 20, [960, 770, 1.3], "out"),
        push(WEIGHT + 26, 26, [1060, 770, 1.3], "smooth"),
        push(WEIGHT + 54, 38, [860, 770, 1.34], "smooth"),
        push(WEIGHT + 96, 18, [960, 790, 1.36], "smooth"),
        push(FOLD + 4, 16, [960, 920, 1.4], "smooth"),
      ]}
      camFx={[shake(WEIGHT + 4, 14, 12), shake(FOLD + 7, 18, 12), punchIn(FOLD + 8, 1.06)]}
    >
      <Performer c={PERUGGIA} x={x} y={py} s={P18.s} f={1} seed="per18" idle={0}
        squash={sq}
        e={[
          { at: -1e9, e: xp(X.focused, { look: [0.2, -1], lid: 0.2, mouth: "tiny" }) },
          { at: LIFT + 2, e: xp(X.triumph, { look: [0.2, -1], mouth: "grin" }) }, // got her!
          { at: WEIGHT, e: xp(X.strain, { lid: 0, eyeScale: 1.45, pupilScale: 0.38, look: [0.2, 0], tilt: 0 }), take: true, dur: 3 },
          { at: WEIGHT + 50, e: xp(X.strain, { lid: 0, eyeScale: 1.35, pupilScale: 0.4, look: [1, 0], tilt: -4, mouth: "forced" }) },
          { at: WEIGHT + 78, e: xp(X.strain, { lid: 0, eyeScale: 1.35, pupilScale: 0.4, look: [-1, 0], tilt: 4, mouth: "grimace" }) },
          { at: W(N18, "hundred"), e: xp(X.strain, { lid: 1, look: [0, 0], mouth: "grimace" }) },
          { at: FOLD - 1, e: xp(X.strain, { lid: 0, eyeScale: 1.5, pupilScale: 0.3, look: [0, 0.05], mouth: "o", tilt: 0 }), dur: 3 },
          { at: FOLD + 10, e: xp(X.blank, { lid: 0.2, eyeScale: 1.35, pupilScale: 0.35, look: [0, 0.05], mouth: "wavy", sweat: true }) },
        ]}
        arms={arms}
        lean={rotB * 0.7}
        moves={[tremble({ at: WEIGHT, len: FOLD - WEIGHT, intensity: 1.1 }), sweatDrop({ at: WEIGHT + 30, len: 24 }), sweatDrop({ at: WEIGHT + 66, len: 24 }), freeze({ at: FOLD + 10, len: 40, intensity: 0.15 })]} />
      {/* the box (over him when he folds) with a tag */}
      <g transform={`rotate(${rotB} ${x} ${bottom})`}>
        <MonaLisa cx={x} cy={boxCy} w={BW} frame="box" look={[0.35, 0]} />
        {/* the wooden brace */}
        <path d={`M ${x - 148} ${boxCy + BH / 2 + 20} L ${x + 148} ${boxCy + BH / 2 + 20}`} {...st(16)} /><path d={`M ${x - 148} ${boxCy + BH / 2 + 20} L ${x + 148} ${boxCy + BH / 2 + 20}`} {...st(9, "#8A6A48")} />
        <g transform={`translate(${x + 120} ${boxCy - BOXH / 2 + 40})`}>
          <Pop f={f} at={W(N18, "two") - 2} x={0} y={0} rot={10 * Math.sin(f * 0.25)}>
            <path d="M 0 0 L 30 70" {...st(5)} />
            <g transform="translate(60 120) rotate(8)"><path d="M -100 -52 L 78 -52 L 108 0 L 78 52 L -100 52 Z" {...inked("#F2D27A", 5)} /><circle cx={78} cy={0} r={9} {...inked("#F7F3E9", 3)} /><text x={-14} y={22} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={60} fill={INK}>200 lb</text></g>
          </Pop>
        </g>
      </g>
      {/* hands over the lower edge of the box */}
      {[hf, hb].map((h, i) => { const k = P18.s * 0.84; return <circle key={i} cx={x + h[0] * k + 0} cy={py + h[1] * k * sq} r={27} {...inked(PERUGGIA.look.skin)} />; })}
      <Burst f={f} at={WEIGHT + 4} x={x} y={1010} r={150} n={9} />
      <Dust f={f} at={FOLD + 7} x={x - 230} y={930} s={1.3} /><Dust f={f} at={FOLD + 7} x={x + 230} y={930} s={1.3} />
    </Shot>
  );
};

// ---------- row 19: the stairwell, without words ----------
// screws (squeak +18) -> brace (clunk +66) -> glass box (+108) -> frame over his head (+150 clunk) -> her -> the smock
const S0 = R19;
const BRACE = S0 + 56;
const BRACE_L = S0 + 66;
const GLASS = S0 + 94;
const GLASS_L = S0 + 109;
const FRAME = S0 + 122; // pops off: round his neck
const FRAME_OFF = S0 + 144;
const FRAME_L = S0 + 152;
const HOLD = S0 + 160; // her, alone
const SIGH = S0 + 196;
const WRAP = S0 + 208;
const WK: [number, number] = [800, 560]; // the work: centre of the painting
const PW = 210;
const PH = PW * 1.45;
const PILE: [number, number] = [420, 742];

const Piece: React.FC<{ kind: "brace" | "glass" | "frame" }> = ({ kind }) => {
  if (kind === "brace") return <g><rect x={-150} y={-17} width={300} height={34} rx={5} {...inked("#8A6A48")} />{[-120, -40, 40, 120].map((x) => <circle key={x} cx={x} cy={0} r={6} fill="#3A2E26" />)}</g>;
  if (kind === "glass") return <g><rect x={-165} y={-PH / 2 - 52} width={330} height={PH + 104} rx={6} fill="#DDE8EA" fillOpacity={0.45} stroke={INK} strokeWidth={5} /><path d="M -140 -170 L -40 -186 M -140 -140 L -90 -148 M 140 60 L 140 150" {...st(9, "#FFFFFF")} /></g>;
  const b = 30;
  return <path fillRule="evenodd" d={`M ${-PW / 2 - b} ${-PH / 2 - b} h ${PW + 2 * b} v ${PH + 2 * b} h ${-PW - 2 * b} Z M ${-PW / 2} ${-PH / 2} v ${PH} h ${PW} v ${-PH} Z`} {...inked("#C9A04A")} />;
};
/** Flat on the pile (side view), as in SB14. */
const Flat: React.FC<{ kind: "brace" | "glass" | "frame" }> = ({ kind }) =>
  kind === "brace" ? <rect x={-150} y={-15} width={300} height={30} rx={4} {...inked("#8A6A48")} />
    : kind === "glass" ? <g><rect x={-150} y={-17} width={300} height={34} rx={4} {...inked("#DCE8EA")} /><path d="M -130 -8 L -10 -8" {...st(6, "#FFFFFF")} /></g>
      : <rect x={-160} y={-18} width={320} height={36} rx={4} {...inked("#C9A04A")} />;

export const Row19: React.FC = () => {
  const f = useFilmFrame();
  const P = { x: 1130, y: 1180, s: 1.3, f: -1 as const, c: PERUGGIA };
  const SCREWS = [S0 + 16, S0 + 27, S0 + 38, S0 + 49];
  const CORNERS: [number, number][] = [[WK[0] - 110, WK[1] + 206], [WK[0] - 36, WK[1] + 206], [WK[0] + 36, WK[1] + 206], [WK[0] + 110, WK[1] + 206]];
  const si = SCREWS.findIndex((t) => f < t);
  const cur = si < 0 ? 3 : si;
  const prevT = cur === 0 ? S0 : SCREWS[cur - 1];
  const toC = cur === 0 ? CORNERS[0] : [lerp(CORNERS[cur - 1][0], CORNERS[cur][0], ramp(f, prevT, prevT + 5)), CORNERS[cur][1]] as [number, number];
  const turning = f < BRACE - 4;
  const tw = Math.sin(f * 1.1);
  const gone = (t: number) => f >= t;
  // where a removed piece is
  const fly = (t0: number, t1: number, from: [number, number], slot: number) => {
    const t = clamp01((f - t0) / (t1 - t0));
    const q = arc(t, from, [PILE[0], PILE[1] - slot * 34], 170);
    return { q, t, landed: f >= t1 };
  };
  const brace = fly(BRACE, BRACE_L, [WK[0], WK[1] + 206], 0);
  const glass = fly(GLASS, GLASS_L, WK, 1);
  const frame = fly(FRAME_OFF, FRAME_L, [1120, 600], 2);
  const bump1 = (t: number) => 8 * wobble(f, t, 12, 1.5);
  const tidy = ramp(f, FRAME_L + 2, FRAME_L + 7, "pop");
  const worn = f >= FRAME + 5 && f < FRAME_OFF;
  // hands
  const gripG: [number, number] = [WK[0] + 168, WK[1] + 30 + (f >= GLASS - 18 && f < GLASS ? 8 * noise(f, 2, 7) : 0)];
  let hand: [number, number] = turning ? [toC[0] + 92, toC[1] - 6 + 4 * tw] : gripG;
  let back: [number, number] = [WK[0] + 150, WK[1] - 60];
  if (f >= BRACE - 4 && f < BRACE_L) { const t = ramp(f, BRACE - 4, BRACE); hand = [lerp(toC[0] + 92, WK[0] + 130, t) - 160 * ramp(f, BRACE, BRACE + 5), WK[1] + 206 - 180 * ramp(f, BRACE, BRACE + 5)]; }
  if (f >= GLASS) hand = [lerp(gripG[0], 760, ramp(f, GLASS, GLASS + 6)), lerp(gripG[1], 480, ramp(f, GLASS, GLASS + 6))];
  if (f >= GLASS_L) hand = [WK[0] + 130, WK[1] + 80 + (f < FRAME ? 10 * noise(f, 5, 6) * ramp(f, GLASS_L + 2, FRAME - 4) : 0)];
  if (f >= FRAME) hand = [lerp(WK[0] + 130, 1010, ramp(f, FRAME, FRAME + 5)), lerp(WK[1] + 80, 700, ramp(f, FRAME, FRAME + 5))];
  if (f >= FRAME_OFF - 6) { hand = [lerp(1010, 980, ramp(f, FRAME_OFF - 6, FRAME_OFF)), lerp(700, 560, ramp(f, FRAME_OFF - 6, FRAME_OFF))]; back = [1230, 560]; }
  const holding = f >= FRAME_OFF + 2;
  const lift = ramp(f, FRAME_OFF + 2, HOLD + 4, "smooth");
  const pan: [number, number] = [lerp(WK[0], 905, lift), lerp(WK[1], 610, lift)];
  if (holding) { hand = [pan[0] + 60, pan[1] + 120]; back = [pan[0] + 96, pan[1] - 30]; }
  const wrapT = ramp(f, WRAP, WRAP + 10, "out");
  const wrapped = f >= WRAP + 10;
  const patted = f >= WRAP + 12 ? 10 * Math.abs(Math.sin((f - WRAP - 12) * 0.42)) * (f < WRAP + 28 ? 1 : 0) : 0;
  const popF = ramp(f, FRAME, FRAME + 5, "pop");
  return (
    <Shot from={R19} to={R20} clamp={false}
      set={<Cam cx={960} cy={540} zoom={1}><ServiceStair handle /></Cam>}
      cam={[
        cut(R19, [880, 640, 1.66]), // the screws
        push(R19 + 1, BRACE - R19 - 4, [900, 620, 1.56]),
        push(BRACE - 2, 16, [840, 590, 1.34], "smooth"),
        push(FRAME - 4, 10, [960, 560, 1.46], "smooth"),
        push(FRAME + 6, 12, [1080, 530, 1.75], "smooth"), // a portrait of a thief
        push(FRAME_OFF - 3, 12, [860, 580, 1.36], "smooth"),
        push(HOLD, SIGH - HOLD, [1000, 560, 1.7], "smooth"), // her, at last
        push(WRAP + 2, 20, [1010, 570, 1.62], "smooth"),
      ]}
      camFx={[shake(BRACE_L, 6, 6), shake(GLASS_L, 4, 6), shake(FRAME + 2, 7, 7), shake(FRAME_L, 6, 6)]}
    >
      {/* the pile on the steps */}
      <g transform={`translate(0 ${bump1(BRACE_L) + bump1(GLASS_L) + bump1(FRAME_L)})`}>
        {brace.landed ? <g transform={`translate(${PILE[0]} ${PILE[1]})`}><Flat kind="brace" /></g> : null}
        {glass.landed ? <g transform={`translate(${PILE[0]} ${PILE[1] - 34})`}><Flat kind="glass" /></g> : null}
        {frame.landed ? <g transform={`translate(${PILE[0] + 46 * (1 - tidy)} ${PILE[1] - 70}) rotate(${-9 * (1 - tidy)})`}><Flat kind="frame" /></g> : null}
      </g>
      <Dust f={f} at={BRACE_L} x={PILE[0]} y={PILE[1] + 10} s={1.1} /><Dust f={f} at={GLASS_L} x={PILE[0]} y={PILE[1] - 20} s={1.1} /><Dust f={f} at={FRAME_L} x={PILE[0]} y={PILE[1] - 50} s={1.1} />
      {/* landed screws, and screws in the air */}
      {SCREWS.map((t, i) => {
        if (f < t) return null;
        const u = clamp01((f - t) / 14);
        const q = arc(u, CORNERS[i], [WK[0] - 150 + i * 46, 886], 90);
        return <g key={i} transform={`translate(${q[0]} ${q[1]}) rotate(${u * 500})`}><path d="M -14 0 L 10 0" {...st(9, "#8A9098")} /><path d="M -16 -9 L -16 9" {...st(8)} /></g>;
      })}
      {/* him */}
      <Performer c={PERUGGIA} x={P.x} y={P.y} s={P.s} f={-1} seed="per19"
        e={[
          { at: -1e9, e: xp(X.focused, { look: [0.8, 0.9], mouth: "tiny", lid: 0.35 }) },
          { at: S0 + 30, e: xp(X.sidelong, { look: [-1, -0.6], mouth: "tiny", sweat: false }), dur: 4 }, // a sound upstairs?
          { at: S0 + 42, e: xp(X.focused, { look: [0.8, 0.9], mouth: "smirk", lid: 0.35 }) },
          { at: BRACE, e: xp(X.smile, { look: [1, 0.2] }), take: true },
          { at: GLASS - 18, e: xp(X.strain, { lid: 0.85, mouth: "grimace", sweat: true }) },
          { at: GLASS, e: xp(X.smile, { look: [1, 0.1], mouth: "grin" }), take: true },
          { at: GLASS_L + 2, e: xp(X.strain, { lid: 0.85, mouth: "forced", sweat: true }) },
          { at: FRAME, e: xp(X.shocked, { look: [0.6, 0.3], mouth: "o" }), take: true, dur: 3 },
          { at: FRAME + 8, e: xp(X.unblinking, { look: [0, 0.05], lid: 0.35, mouth: "flat" }) }, // a portrait
          { at: FRAME_OFF + 2, e: xp(X.smile, { look: [1, 0.4], lid: 0.4 }) },
          { at: HOLD, e: xp(X.wonder, { look: [1, 0.1], mouth: "smile", sparkle: 0.8 }), take: true },
          { at: SIGH - 8, e: xp(X.dreamy, { lid: 1, mouth: "o", blush: true }), dur: 6 },
          { at: SIGH + 4, e: xp(X.dreamy, { lid: 0.8, mouth: "smile", blush: true }) },
          { at: WRAP + 12, e: xp(X.casual, { look: [-0.2, -0.9], mouth: "o", sweat: false, tilt: -8 }) }, // whistling
        ]}
        arms={{ ...reachFront(P, hand), ...(holding || f >= FRAME_OFF - 6 ? reachBack(P, back) : { backElbow: [60, -290] as [number, number], backHand: [120, -250] as [number, number] }) }}
        frontProp={turning ? <g transform={`rotate(180) scale(1 ${0.8 + 0.25 * tw})`}><Screwdriver a={0} /></g> : undefined} propOver
        moves={[
          bob({ at: S0, len: 50, amp: 3, speed: 0.55 }),
          tremble({ at: GLASS - 18, len: 18, intensity: 1.2 }),
          impact({ at: GLASS }),
          tremble({ at: GLASS_L + 3, len: FRAME - GLASS_L - 4, intensity: 1.2 }),
          jolt({ at: FRAME, intensity: 0.7 }),
          freeze({ at: FRAME + 8, len: FRAME_OFF - FRAME - 14, intensity: 0.1 }),
          (ff) => ({ squash: 1 + 0.06 * bump(ff, SIGH - 12, 14) - 0.06 * bump(ff, SIGH + 2, 22), sink: 16 * bump(ff, SIGH + 2, 30) }),
          headTilt({ at: HOLD + 4, deg: -8, len: 26 }),
        ]}
        headOverlay={worn ? <g transform={`rotate(${6 * wobble(f, FRAME + 5, 18)}) scale(0.92)`}><path fillRule="evenodd" d="M -180 -190 h 360 v 400 h -360 Z M -140 -150 v 320 h 280 v -320 Z" {...inked("#C9A04A")} /><path d="M -160 -170 h 320 v 360 h -320 Z" fill="none" stroke="#A97F2E" strokeWidth={6} /></g> : undefined}
      />
      {/* the work: the painting, losing a layer at a time */}
      {!wrapped ? (
        <g transform={`translate(${pan[0]} ${pan[1]}) rotate(${-3 + 3 * lift + (f >= GLASS - 18 && f < FRAME ? 1.2 * noise(f, 9, 5) : 0)})`}>
          <MonaLisa cx={0} cy={0} w={lerp(PW, 200, lift)} frame="none" look={[0.35, 0]} />
          {!gone(FRAME) ? <Piece kind="frame" /> : null}
          {!gone(GLASS) ? <Piece kind="glass" /> : null}
          {!gone(BRACE) ? <g transform="translate(0 206)"><Piece kind="brace" /></g> : null}
        </g>
      ) : null}
      {gone(BRACE) && !brace.landed ? <g transform={`translate(${brace.q[0]} ${brace.q[1]}) rotate(${-360 * brace.t})`}><Piece kind="brace" /></g> : null}
      {gone(GLASS) && !glass.landed ? <g transform={`translate(${glass.q[0]} ${glass.q[1]}) scale(${lerp(1, 0.9, glass.t)} ${lerp(1, 0.16, glass.t)})`}><Piece kind="glass" /></g> : null}
      {f >= FRAME && f < FRAME + 5 ? <g transform={`translate(${lerp(WK[0], 1105, popF)} ${lerp(WK[1], 560, popF)}) rotate(${-20 * popF})`}><Piece kind="frame" /></g> : null}
      {f >= FRAME_OFF && !frame.landed ? <g transform={`translate(${frame.q[0]} ${frame.q[1]}) rotate(${-200 * frame.t}) scale(1 ${lerp(1, 0.2, frame.t)})`}><Piece kind="frame" /></g> : null}
      <Burst f={f} at={GLASS} x={WK[0]} y={WK[1]} r={220} n={10} /><Burst f={f} at={FRAME} x={WK[0]} y={WK[1]} r={220} n={10} />
      {/* her glow */}
      {f >= HOLD && f < WRAP + 2 ? <g opacity={0.7 * ramp(f, HOLD, HOLD + 10) * (1 - ramp(f, WRAP - 6, WRAP))}>{Array.from({ length: 10 }).map((_, i) => { const q = (i / 10) * Math.PI * 2 + f * 0.02; return <path key={i} d={`M ${pan[0] + Math.cos(q) * 190} ${pan[1] + Math.sin(q) * 210} L ${pan[0] + Math.cos(q) * 232} ${pan[1] + Math.sin(q) * 256}`} {...st(7, "#F2C84A")} />; })}</g> : null}
      {/* the white smock goes round her */}
      {f >= WRAP && !wrapped ? <g transform={`translate(${lerp(1180, pan[0], wrapT)} ${lerp(330, pan[1], wrapT)}) rotate(${-50 * (1 - wrapT)}) scale(${0.6 + 0.5 * wrapT} ${0.5 + 0.6 * wrapT})`}><path d="M -130 -160 Q -40 -190 30 -160 Q 90 -140 136 -164 L 150 150 Q 60 130 0 168 Q -80 130 -146 160 Z" {...inked("#F1EDE3")} /><path d="M -60 -120 Q -40 0 -70 110 M 50 -120 Q 70 0 44 110" {...st(4, "#C9C2B2")} /></g> : null}
      {wrapped ? <g transform={`translate(${pan[0]} ${pan[1] + patted * 0.4}) scale(${1 + 0.1 * wobble(f, WRAP + 10, 14)})`}><Bundle w={220} h={310} a={-3} /></g> : null}
      {wrapped || holding ? (() => { const hh: [number, number] = [pan[0] + 60, pan[1] + 120 - patted]; return <circle cx={hh[0]} cy={hh[1]} r={23} {...inked(PERUGGIA.look.skin)} />; })() : null}
      <Dust f={f} at={WRAP + 8} x={pan[0]} y={pan[1] + 150} s={1.2} />
      {f >= SIGH - 2 && f < SIGH + 20 ? <g opacity={1 - clamp01((f - SIGH) / 20)}>{[0, 1, 2].map((i) => <circle key={i} cx={1010 - (f - SIGH + 2) * (3 + i) - i * 26} cy={640 + i * 6 - (f - SIGH)} r={12 + i * 5} fill="#F4F1EA" stroke="#8A7A66" strokeWidth={3} />)}</g> : null}
      <Notes f={f} from={WRAP + 14} to={R20} x={1010} y={480} dir={-1} s={1.0} />
    </Shot>
  );
};
export const T17 = { HER1, HIM1, HER2, STOPS, R17 };
export const T18 = { LIFT, WEIGHT, FOLD };
export const T19 = { SCREWS: [S0 + 16, S0 + 27, S0 + 38, S0 + 49], BRACE_L, GLASS, GLASS_L, FRAME, FRAME_L, HOLD, SIGH, WRAP };
void Canvas; void EASE; void Card; void walkCycle; void R20;
