// Act 4b, rows 62-66: the trial. One two-shot stage (cage left, counsel right) + the judges' bench.
import React from "react";
import { INK, inked } from "../../../../sketch/kit";
import { SignText } from "../../../../sets/f01/common";
import { COURT, FlorenceCourt, CageFront } from "../../../../sets/f01/FlorenceCourt";
import { Castiglione, FrancisI, MonaLisa } from "../../../../sets/f01/Paintings";
import { bump, clamp01, cut, deflate, freeze, headTilt, hop, lerp, noise, nod, punchlineHold, push, ramp, shake, tremble, wobble, impact, sweatDrop, type CamKey, type Move } from "../../../../rigs/moves";
import { ARMS, X, xp, type CastMember } from "../../cast/Person";
import { DETECTIVE, DINER, GENT, JUDGE, LADY, LAWYER, PERUGGIA_SUIT, PHOTOGRAPHER, PROSECUTOR, SUPERVISOR, COWORKER_A } from "../../cast/cast";
import { Finger, Notebook, Palm, Pen } from "../../props";
import { A, lineOff, lineOn, rowFrom, useFilmFrame } from "../../anim/clock";
import type { ArmKey, ArmsX, ExprKey } from "../../anim/face";
import { reachFront } from "../../anim/ik";
import { Performer, type PathKey } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import { ArtCart, CageBars, CourtWall, GREEN, HaHa, PatriotBalloon, PressCamera, Thought, st } from "./parts";

const R62 = rowFrom("62"), R63 = rowFrom("63"), R64 = rowFrom("64"), R64b = rowFrom("64b"), R65 = rowFrom("65"), R66 = rowFrom("66"), R67 = rowFrom("67");
const wd = (row: string, line: string, word: number | string, n = 0) => A(row, { line, word, n });
const PER = "r063_peruggia", PRO = "r064_prosecutor", PA = "r064b_peruggia_a", PB = "r064b_peruggia_b", NB = "r064b_narrator";
const LON = "r065_prosecutor", P5A = "r065_peruggia_a", P5B = "r065_peruggia_b", LAW = "r066_lawyer";

// ---------- the stage ----------
export const PP = { x: 430, y: 1140, s: 1.55 };
const V_P: [number, number, number] = [740, 480, 1.3]; // Peruggia single (his head at screen ~557, 570)
const V_C: [number, number, number] = [1280, 490, 1.5]; // counsel single
const RAIL: [number, number] = [730, 830];
const Cage: React.FC<{ dx?: number }> = ({ dx = 0 }) => <g transform={`translate(${dx} 0)`}><CageBars x0={140} x1={730} top={286} bars={[140, 232, 640, 730]} rail={RAIL[1]} /></g>;
const armsHeart: ArmsX = { frontElbow: [112, -262], frontHand: [54, -318], backElbow: [-46, -282], backHand: [-56, -198] };
const armsHeartSky: ArmsX = { frontElbow: [112, -262], frontHand: [54, -318], backElbow: [-130, -400], backHand: [-150, -520] };
const armsRail: ArmsX = { frontElbow: [112, -280], frontHand: [120, -232], backElbow: [-100, -290], backHand: [-110, -232] };
const armsOut: ArmsX = { frontElbow: [140, -330], frontHand: [205, -400], backElbow: [-120, -330], backHand: [-170, -400] };

const Peruggia: React.FC<{ e: ExprKey[]; arms: ArmKey[]; moves?: Move[]; lines?: string[]; seed: string; path?: PathKey[]; frontProp?: React.ReactNode; blinks?: boolean; headOverlay?: (f: number) => React.ReactNode }> = (p) => (
  <Performer c={PERUGGIA_SUIT} x={PP.x} y={PP.y} s={PP.s} f={1} noHat lines={p.lines ?? []} seed={p.seed} e={p.e} arms={p.arms} moves={p.moves} path={p.path} frontProp={p.frontProp} blinks={p.blinks} headOverlay={p.headOverlay} />
);
/** The balloon tied to the rail: `size` breathes with his patriotism. */
const RailBalloon: React.FC<{ size: number; a?: number; string?: number }> = ({ size, a, string = 300 }) => {
  const f = useFilmFrame();
  return <g transform={`translate(${RAIL[0]} ${RAIL[1]})`}><PatriotBalloon size={size} string={string} a={a ?? 3 * Math.sin(f * 0.07)} /></g>;
};

// ---------- 62: the trial; he poses for the press ----------
const WIDE_END = wd("62", "r062_narrator", 1) + 8;
export const FLASHES = [R62 + 6, R62 + 21, WIDE_END + 3, wd("62", "r062_narrator", "trial") - 2, wd("62", "r062_narrator", "trial") + 16];
const flashAt = (f: number) => FLASHES.reduce((m, t) => Math.max(m, f >= t ? 1 - ramp(f, t, t + 8, "out") : 0), 0);
const WideCourt: React.FC = () => {
  const f = useFilmFrame();
  const b = COURT.bench;
  return (
    <Shot from={R62} to={WIDE_END} set={<FlorenceCourt crowd={false} />} cam={[cut(R62, [960, 540, 1]), push(R62 + 1, 40, [860, 520, 1.1])]}
      overlay={<rect width={1920} height={1080} fill="#FFFFFF" opacity={Math.max(f < R62 + 8 ? 1 - ramp(f, R62, R62 + 8) : 0, 0.55 * flashAt(f))} />}
      fg={
        <g>
          <rect x={-100} y={1000} width={2200} height={200} fill="#6E4A30" />
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 40 + i * 170;
            const y = 970 + 5 * Math.sin(f * 0.15 + i * 2);
            return <g key={i}><path d={`M ${x - 92} 1120 Q ${x - 92} ${y + 40} ${x} ${y + 40} Q ${x + 92} ${y + 40} ${x + 92} 1120 Z`} fill={["#5A5148", "#4B4A52", "#5E5247", "#3E4A60"][i % 4]} /><circle cx={x} cy={y} r={60} fill={["#3A2A22", "#6A5A50", "#2B211C", "#8A6A4A"][i % 4]} />{i % 3 === 0 ? <ellipse cx={x} cy={y - 44} rx={74} ry={15} fill="#2B2A30" /> : null}</g>;
          })}
        </g>
      }
    >
      {[[700, GENT], [960, JUDGE], [1220, SUPERVISOR]].map(([x], i) => <Performer key={i} c={SIDE[i]} x={x as number} y={i === 1 ? 700 : 690} s={i === 1 ? 0.92 : 0.78} f={-1} seed={`wj${i}`} e={X.stern} arms={ARMS.down} />)}
      <rect x={b.x} y={b.y} width={b.w} height={540} fill="#7A5236" stroke="#6B5A4C" strokeWidth={3} />
      <rect x={b.x - 30} y={b.y - 20} width={b.w + 60} height={30} rx={6} fill="#5E3E28" stroke="#6B5A4C" strokeWidth={3} />
      <Performer c={PERUGGIA_SUIT} x={310} y={930} s={1.05} f={1} noHat seed="wp" e={xp(X.beam, { lid: 0.3 })} arms={ARMS.hips} />
      <CageFront from={0} to={2} /><CageFront from={6} to={8} />
    </Shot>
  );
};
const SIDE: CastMember[] = [
  { ...JUDGE, look: { ...JUDGE.look, glasses: false, hairColor: "#8A7A6A" }, beard: undefined, stache: "walrus", stacheColor: "#B8B0A6", belly: 0.6 },
  JUDGE,
  { ...JUDGE, look: { ...JUDGE.look, skin: "#E3AE84", skinShade: "#C99266" }, beard: "mutton", stacheColor: "#8A8078", height: 1.04 },
];
const PoseShot: React.FC = () => {
  const f = useFilmFrame();
  const twirl = FLASHES[3];
  return (
    <Shot from={WIDE_END} to={R63} set={<CourtWall light={1500} />} cam={[cut(WIDE_END, [738, 540, 1.32]), push(WIDE_END + 1, 50, [700, 555, 1.46])]}
      fg={<><Cage /><PressCamera x={1110} y={600} s={1.25} pop={flashAt(f)} /></>}
      overlay={<rect width={1920} height={1080} fill="#FFFFFF" opacity={0.5 * flashAt(f)} />}
    >
      <Performer c={PHOTOGRAPHER} x={1300} y={1180} s={1.35} f={-1} seed="photog" e={xp(X.focused, { look: [1, 0] })} arms={{ frontElbow: [120, -300], frontHand: [170, -330], backElbow: [60, -280], backHand: [130, -300] }} moves={[nod({ at: FLASHES[3] }), nod({ at: FLASHES[4] })]} />
      <Peruggia seed="pose" lines={[]}
        e={[
          { at: -1e9, e: xp(X.proud, { look: [0.9, -0.2] }) },
          { at: twirl - 12, e: xp(X.smug, { look: [1, 0], tilt: 6 }), take: true, dur: 5 },
          { at: twirl + 6, e: xp(X.beam, { lid: 0.1, look: [1, 0], tilt: -12 }), take: true, dur: 5 },
        ]}
        arms={[{ at: -1e9, a: ARMS.hips }, { at: twirl - 13, a: { ...ARMS.hips, frontElbow: [150, -330], frontHand: [136, -432] }, dur: 6 }, { at: twirl + 6, a: { ...armsOut, frontElbow: [150, -440], frontHand: [160, -550], backElbow: [-108, -300], backHand: [-74, -236] }, dur: 6 }]}
        moves={[hop({ at: twirl + 4, height: 30, air: 8 }), punchlineHold({ at: twirl + 14, len: 30 })]}
      />
    </Shot>
  );
};

// ---------- the judges ----------
const JUDGE_TOP = 720;
export const BenchShot: React.FC<{ from: number; to: number; lines: string[]; e: ExprKey[]; arms?: ArmKey[]; moves?: Move[]; sideE?: [ExprKey[], ExprKey[]]; zzz?: boolean; cam?: CamKey[]; frontProp?: React.ReactNode; shakes?: number[]; block?: boolean }> = ({ from, to, lines, e, arms, moves, sideE, zzz = true, cam, frontProp, shakes = [], block }) => {
  const f = useFilmFrame();
  const snore = Math.sin(f * 0.09);
  return (
    <Shot from={from} to={to} set={<CourtWall light={1750} />} cam={cam ?? [cut(from, [960, 500, 1.06]), push(from + 1, to - from, [940, 490, 1.14])]} camFx={shakes.map((s) => shake(s, 16, 10))}
      fg={
        <g>
          <rect x={-300} y={JUDGE_TOP} width={2500} height={600} fill="#7A5236" stroke="#6B5A4C" strokeWidth={4} />
          <rect x={-300} y={JUDGE_TOP - 24} width={2500} height={46} rx={8} fill="#5E3E28" stroke="#4A3020" strokeWidth={4} />
          {[60, 560, 1060, 1560].map((x) => <rect key={x} x={x} y={JUDGE_TOP + 70} width={400} height={240} fill="none" stroke="#5E3E28" strokeWidth={6} />)}
          {block ? <path d={`M 420 ${JUDGE_TOP - 22} l 16 -22 l 150 0 l 16 22 Z`} {...inked("#8A5A36", 5)} /> : null}
        </g>
      }
    >
      <Performer c={SIDE[0]} x={290} y={1240} s={1.22} f={1} seed="side0" e={sideE?.[0] ?? xp(X.stern, { look: [0.9, 0.2] })} arms={ARMS.down} />
      <Performer c={SIDE[2]} x={1620} y={1250 + (zzz ? 8 * snore : 0)} s={1.2} f={-1} seed="side2" blinks={!zzz} e={sideE?.[1] ?? xp(X.tired, { lid: 1, mouth: snore > 0 ? "o" : "flat", tilt: 14 })} arms={ARMS.down} lean={6} />
      {zzz && !sideE ? [0, 1, 2].map((i) => {
        const t = ((f + i * 20) % 60) / 60;
        return <g key={i} opacity={Math.sin(t * Math.PI)}><SignText x={1770 + 40 * t} y={560 - 170 * t} size={34 + 26 * t} color={INK} weight={900}>z</SignText></g>;
      }) : null}
      <Performer c={JUDGE} x={930} y={1310} s={1.65} f={-1} lines={lines} seed="judge" e={e} arms={arms ?? [{ at: -1e9, a: ARMS.down }]} moves={moves} frontProp={frontProp} propOver />
    </Shot>
  );
};

// ---------- 63: "For Italy!" ----------
const CUT63 = lineOn(PER) - 5;
const CARTS = wd("63", PER, "carts") - 4;
const JudgeWhy: React.FC = () => (
  <BenchShot from={R63} to={CUT63} lines={["r063_judge"]}
    e={[{ at: -1e9, e: xp(X.stern, { look: [0.7, 0.2] }) }, { at: wd("63", "r063_judge", "take") - 2, e: xp(X.eyebrow, { look: [0.9, 0.2] }), take: true }]}
    arms={[{ at: -1e9, a: ARMS.down }]} moves={[nod({ at: wd("63", "r063_judge", "Why") })]} />
);
const Carts: React.FC<{ f: number }> = ({ f }) => {
  const t = f - CARTS;
  return (
    <g>
      <clipPath id="a4carts"><ellipse rx={300} ry={186} /></clipPath>
      <g clipPath="url(#a4carts)">
        <rect x={-400} y={64} width={800} height={200} fill="#E3D2A6" />
        <path d="M -400 64 L 400 64" {...st(5)} />
        <path d="M -300 64 L -190 -40 L -110 64 Z M 60 64 L 160 -20 L 250 64 Z" fill="#CFC39B" />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-420 + t * 7.6 - i * 290} ${52 + 4 * Math.sin(t * 0.7 + i)}) scale(0.9)`}><ArtCart roll={t * 9} /></g>)}
      </g>
      <g transform="translate(-196 -104)"><rect x={-84} y={-30} width={168} height={58} rx={6} {...inked("#DDE9D8", 4)} /><SignText x={0} y={12} size={34} weight={900} color={GREEN}>ITALIA</SignText></g>
      <path d="M -84 -104 L 72 -104 M 44 -124 L 74 -104 L 44 -84" {...st(9)} />
      <g transform="translate(190 -104)"><rect x={-94} y={-30} width={188} height={58} rx={6} {...inked("#DCE3F0", 4)} /><SignText x={0} y={12} size={34} weight={900} color="#2E4A7A">FRANCE</SignText></g>
    </g>
  );
};
const ForItaly: React.FC = () => {
  const f = useFilmFrame();
  const size = 0.35 + 0.4 * ramp(f, CUT63 + 4, wd("63", PER, "Italy") + 8, "pop") + 0.3 * ramp(f, CARTS, R64 - 20, "soft") + 0.03 * Math.sin(f * 0.25);
  const k = ramp(f, CARTS, CARTS + 8, "pop") * (1 - ramp(f, R64 - 14, R64 - 8));
  return (
    <Shot from={CUT63} to={R64} set={<CourtWall />} cam={[cut(CUT63, [740, 480, 1.3]), push(CUT63 + 1, 120, [738, 470, 1.36])]}
      fg={<><Cage /><RailBalloon size={size} /></>}
      overlay={<Thought x={1440} y={610} k={0.86 * k} tail={[800, 760]}><g transform="scale(1.12)"><Carts f={f} /></g></Thought>}
    >
      <Peruggia seed="forItaly" lines={[PER]}
        e={[
          { at: -1e9, e: xp(X.proud, { look: [0.6, -0.2], mouth: "flat" }) },
          { at: lineOn(PER), e: xp(X.triumph, { look: [0.3, -0.7], tilt: -12 }), take: true },
          { at: wd("63", PER, "saw") - 2, e: xp(X.kind, { look: [1, 0], brows: [[0.7, 0.9], [0.7, 0.9]] }), take: true },
          { at: CARTS, e: xp(X.wonder, { look: [1, 0.1], sparkle: 0.6 }) },
          { at: wd("63", PER, "leaving") - 2, e: xp(X.hurt, { look: [1, 0.2], blush: false }), dur: 8 },
          { at: lineOff(PER) - 8, e: xp(X.proud, { look: [0.2, -0.7], tilt: -14, lid: 0.7 }), take: true },
        ]}
        arms={[{ at: -1e9, a: armsRail }, { at: lineOn(PER) - 4, a: armsHeart, dur: 6 }, { at: wd("63", PER, "Italy") - 4, a: armsHeartSky, dur: 7 }, { at: wd("63", PER, "saw") - 4, a: armsHeart }, { at: CARTS, a: { ...armsHeart, frontElbow: [150, -350], frontHand: [215, -410] } }, { at: lineOff(PER) - 8, a: armsHeart }]}
        moves={[impact({ at: lineOn(PER) + 4 }), punchlineHold({ at: lineOff(PER), len: 24 })]}
      />
    </Shot>
  );
};

// ---------- 64: Francis I ----------
const KING = wd("64", PRO, "King") - 6;
const FOUR = wd("64", PRO, "Four") - 6;
const POP = lineOff(PRO) + 6; // the balloon lets go (rough cut: balloon_wheeze at end + 0.2 s)
const LAND = POP + 24;
const Pros = { x: 1500, y: 1240, s: 1.5, f: -1 as const, c: PROSECUTOR };
/** The balloon's farting flight: loops over the room, ending as a rag on his head. */
const flightAt = (f: number) => {
  const t = clamp01((f - POP) / (LAND - POP));
  const x = lerp(RAIL[0], PP.x + 10, t) + 330 * Math.sin(t * 9.4) * (1 - t) + 120 * Math.sin(t * 22) * t * (1 - t);
  const y = lerp(420, 352, t) - 230 * Math.sin(t * 7.4) * (1 - t) - 120 * t * (1 - t);
  return { x, y, t, a: t * 720 + (t >= 1 ? -68 : 0) };
};
const FrancisShot: React.FC = () => {
  const f = useFilmFrame();
  const up = ramp(f, KING, KING + 10, "pop");
  const py = lerp(1330, 520, up) + 4 * Math.sin(f * 0.12);
  const fl = flightAt(f);
  const held = f < POP;
  const squeeze = 1 - 0.18 * ramp(f, wd("64", PRO, "bought"), wd("64", PRO, "bought") + 6) - 0.12 * ramp(f, FOUR + 6, FOUR + 12);
  const look: [number, number] = held ? [1, -0.15] : [clamp01((fl.x - 250) / 500) * 1.6 - 0.8, f < LAND ? -0.9 : -0.6];
  return (
    <Shot from={R64} to={R64b} set={<CourtWall light={1100} />}
      cam={[cut(R64, V_C), push(R64 + 4, 80, [1280, 492, 1.54]), push(FOUR, 16, [960, 540, 1], "smooth"), push(POP - 4, 16, [760, 500, 1.15]), push(LAND - 4, 14, [640, 530, 1.5], "smooth"), push(LAND + 12, 30, [645, 540, 1.56])]}
      camFx={[shake(KING + 8, 8, 7)]}
      fg={
        <g>
          <Cage />
          {held ? <RailBalloon size={1.08 * squeeze + 0.03 * Math.sin(f * 0.25)} /> : null}
          {!held && f < LAND ? <g>
            {[3, 6, 9].map((b) => { const q = flightAt(Math.max(POP, f - b)); return <path key={b} d={`M ${q.x - 14} ${q.y} q 14 -14 28 0`} {...st(6, "#FFFFFF")} opacity={1 - b / 11} />; })}
            <g transform={`translate(${fl.x} ${fl.y}) rotate(${fl.a}) scale(${1 - 0.45 * fl.t}) translate(0 112)`}><PatriotBalloon size={1.0} limp={0.8 * fl.t} string={0} /></g>
          </g> : null}
        </g>
      }
    >
      <Peruggia seed="francis" lines={[]} blinks={false}
        e={[
          { at: -1e9, e: xp(X.proud, { look: [1, 0], tilt: -6 }) },
          { at: KING + 12, e: xp(X.eyebrow, { look: [1, -0.1] }), take: true },
          { at: FOUR + 10, e: xp(X.blank, { look: [1, -0.1], mouth: "flat" }), dur: 5 },
          { at: lineOff(PRO) - 2, e: xp(X.blank, { look: [0.8, -0.1], lid: 1, mouth: "flat" }), dur: 2 }, // blink
          { at: lineOff(PRO) + 2, e: xp(X.blank, { look: [0.8, -0.1], mouth: "flat" }), dur: 2 },
          { at: POP, e: xp(X.blank, { look, mouth: "o", eyeScale: 1.2 }), dur: 3 },
          { at: LAND, e: xp(X.deflated, { look: [0.1, -0.7], mouth: "flat" }), dur: 4 },
        ]}
        arms={[{ at: -1e9, a: armsHeart }, { at: POP + 6, a: ARMS.down, dur: 14 }]}
        moves={[impact({ at: LAND }), deflate({ at: POP + 8, dur: 20, intensity: 0.45 }), punchlineHold({ at: LAND + 1, len: 40 })]}
        headOverlay={(q) => (q >= LAND ? (
          <g transform={`translate(6 ${-104 + 6 * wobble(q, LAND, 12)})`}>
            <path d="M -70 30 Q -90 -20 -20 -22 Q 40 -34 78 -4 Q 96 24 84 84 Q 70 92 62 70 Q 60 30 20 24 Q -30 20 -70 30 Z" {...inked("#F4F1EA", 5)} />
            <path d="M -70 30 Q -90 -20 -20 -22 L -24 20 Q -50 24 -70 30 Z" fill={GREEN} />
            <path d="M 78 -4 Q 96 24 84 84 Q 70 92 62 70 Q 60 36 46 28 L 52 -20 Z" fill="#C8323B" />
            <path d="M -70 30 Q -90 -20 -20 -22 Q 40 -34 78 -4 Q 96 24 84 84 Q 70 92 62 70 Q 60 30 20 24 Q -30 20 -70 30 Z" {...st(5)} />
          </g>
        ) : null)}
      />
      <Performer c={PROSECUTOR} x={Pros.x} y={Pros.y} s={Pros.s} f={-1} lines={[PRO]} seed="pros64"
        e={[
          { at: -1e9, e: xp(X.smug, { look: [1, 0] }) },
          { at: wd("64", PRO, "himself") - 2, e: xp(X.eyebrow, { look: [1, 0] }), take: true },
          { at: KING + 2, e: xp(X.triumph, { look: [1, 0], lid: 0.45 }), take: true },
          { at: lineOff(PRO) + 4, e: xp(X.smug, { look: [1, 0], tilt: -10 }) },
          { at: POP + 2, e: xp(X.smug, { look: [0.8, -0.8] }) },
        ]}
        arms={[{ at: -1e9, a: { ...ARMS.down, frontElbow: [130, -330], frontHand: [150, -440] } }, { at: KING - 5, a: ARMS.down, dur: 5 }, { at: KING, a: { ...ARMS.down, ...reachFront(Pros, [1148, 622]) }, dur: 8, ease: "pop" }]}
        frontProp={f < KING - 4 ? <Finger a={-80} skin="#E3AE84" /> : undefined}
        moves={[nod({ at: wd("64", PRO, "Leonardo") }), nod({ at: FOUR + 6 })]}
      />
      {up > 0 ? (
        <g>
          <FrancisI cx={1010} cy={py} w={220} rot={-3 + 3 * wobble(f, KING + 9, 18)} />
          {f > KING + 10 && f < KING + 26 ? [[860, 350], [1160, 370], [1170, 690]].map(([x, y], i) => <path key={i} d={`M ${x} ${y - 34} L ${x + 8} ${y - 8} L ${x + 34} ${y} L ${x + 8} ${y + 8} L ${x} ${y + 34} L ${x - 8} ${y + 8} L ${x - 34} ${y} L ${x - 8} ${y - 8} Z`} fill="#FFF3C0" stroke={INK} strokeWidth={3} opacity={bump(f, KING + 10, 16)} />) : null}
          <circle cx={1148} cy={py + 102} r={32} {...inked("#E3AE84", 5)} />
        </g>
      ) : null}
    </Shot>
  );
};

// ---------- 64b: "Easier to carry." ----------
const CUT64B = lineOff("r064b_judge") + 4;
const RAPH = wd("64b", PA, "Raphael") - 8;
const MONA = wd("64b", PB, "smaller") - 4;
const SCRATCH = lineOff(PB) + 4;
export const TINY = wd("64b", NB, "Travel") - 2;
const JudgeWhich: React.FC = () => (
  <BenchShot from={R64b} to={CUT64B} lines={["r064b_judge"]} e={[{ at: -1e9, e: xp(X.eyebrow, { look: [0.8, 0.2] }) }, { at: wd("64b", "r064b_judge", "that"), e: xp(X.stern, { look: [0.9, 0.2] }) }]} moves={[headTilt({ at: wd("64b", "r064b_judge", "that"), deg: 7, len: 20 })]} />
);
const MiniP: React.FC<{ f: number; x: number; y: number; s: number; strain?: boolean; children?: React.ReactNode; arms: ArmsX }> = ({ x, y, s, strain, arms, children }) => (
  <g>
    <Performer c={PERUGGIA_SUIT} x={x} y={y} s={s} f={1} noHat seed="mini" e={strain ? xp(X.strain, { lid: 0.5, look: [0, -1] }) : xp(X.beam, { lid: 0.2, look: [0.6, 0] })} arms={arms} between={strain ? undefined : <g transform="translate(128 -300) rotate(6)"><MonaLisa cx={0} cy={0} w={130} frame="none" look={[0, 0]} /></g>} moves={strain ? [tremble({ at: RAPH, len: 120 })] : undefined} />
    {children}
  </g>
);
const CarryShot: React.FC = () => {
  const f = useFilmFrame();
  const kR = ramp(f, RAPH, RAPH + 8, "pop") * (1 - ramp(f, lineOn(PB) + 4, lineOn(PB) + 10));
  const kM = ramp(f, MONA - 10, MONA - 2, "pop") * (1 - ramp(f, SCRATCH, SCRATCH + 4));
  const size = f < TINY
    ? 0.3 + 0.3 * ramp(f, CUT64B, CUT64B + 12, "pop") + 0.3 * ramp(f, lineOn(PB), lineOff(PB), "soft") + (f < SCRATCH ? 0.02 * Math.sin(f * 0.25) : 0)
    : lerp(0.9, 0.28, ramp(f, TINY, TINY + 7, "pop"));
  const crush = ramp(f, wd("64b", PA, "Too"), wd("64b", PA, "big") + 2, "in"); // the Raphael wins
  const pop = ramp(f, SCRATCH, SCRATCH + 8, "pop");
  const scrib = (i: number) => 14 * Math.sin(f * 0.9 + i * 2);
  return (
    <Shot from={CUT64B} to={R65} set={<CourtWall />}
      cam={[cut(CUT64B, V_P), push(CUT64B + 1, 120, [738, 475, 1.34]), push(SCRATCH + 4, 14, V_P), push(TINY + 2, 34, [742, 450, 1.4])]}
      fg={<><Cage /><RailBalloon size={size} a={f > SCRATCH && f < TINY ? 0 : undefined} /></>}
      overlay={
        <g>
          <Thought x={1440} y={610} k={0.86 * kR} tail={[800, 760]}>
            <clipPath id="a4th"><path d="M -330 -900 L 330 -900 L 330 20 Q 320 236 0 240 Q -320 236 -330 20 Z" /></clipPath>
            <g clipPath="url(#a4th)"><MiniP f={f} x={-6} y={lerp(350, 420, crush)} s={0.82} strain arms={{ frontElbow: [120, -430], frontHand: [130, -560], backElbow: [-110, -430], backHand: [-120, -560] }} /></g>
            <g transform={`translate(0 ${lerp(-178, 18, crush)}) rotate(${4 * Math.sin(f * 0.5) * (1 - crush)})`}><Castiglione cx={0} cy={0} w={270} panic={1.4} /></g>
            {crush > 0.9 ? <g>{[-1, 1].map((q) => <circle key={q} cx={q * 178} cy={60} r={22} {...inked("#D7A276", 4)} />)}<path d="M -230 190 q -34 -12 -46 10 M 230 190 q 34 -12 46 10" {...st(6)} /></g> : null}
          </Thought>
          <Thought x={1440} y={610} k={0.86 * kM} tail={[800, 760]}>
            <clipPath id="a4th2"><path d="M -330 -900 L 330 -900 L 330 20 Q 320 236 0 240 Q -320 236 -330 20 Z" /></clipPath>
            <g clipPath="url(#a4th2)"><g transform={`translate(${lerp(-90, 60, clamp01((f - MONA) / 60))} ${-18 * Math.abs(Math.sin((f - MONA) * 0.22))})`}>
              <MiniP f={f} x={0} y={345} s={0.86} arms={{ frontElbow: [130, -270], frontHand: [150, -246], backElbow: [-110, -300], backHand: [-140, -220] }} />
            </g></g>
          </Thought>
        </g>
      }
    >
      <Peruggia seed="carry" lines={[PA, PB]}
        e={[
          { at: -1e9, e: xp(X.deflated, { look: [0.6, 0.2] }) },
          { at: lineOn(PA) - 6, e: xp(X.proud, { look: [0.7, -0.3], mouth: "smile" }), take: true },
          { at: RAPH, e: xp(X.admire, { look: [1, 0.1] }) },
          { at: wd("64b", PA, "Too") - 2, e: xp(X.hurt, { look: [1, 0.2], blush: false, mouth: "frown" }), take: true },
          { at: lineOn(PB) - 3, e: xp(X.kind, { look: [1, 0.1] }), take: true },
          { at: wd("64b", PB, "Easier") - 4, e: xp(X.beam, { lid: 0.15, look: [0.9, 0], tilt: -10 }), take: true },
          { at: SCRATCH + 2, e: xp(X.casual, { look: [0.9, 0.1], sweat: false, mouth: "grin" }), dur: 4 },
          { at: TINY - 4, e: xp(X.sidelong, { look: [1, 0], mouth: "forced" }), take: true, dur: 4 },
        ]}
        arms={[{ at: -1e9, a: ARMS.down }, { at: lineOn(PA) - 8, a: armsHeart }, { at: RAPH, a: { ...armsOut, frontHand: [190, -470], backHand: [-160, -470] } }, { at: wd("64b", PA, "Too"), a: ARMS.shrug }, { at: lineOn(PB) - 4, a: { ...armsHeart, frontElbow: [120, -290], frontHand: [130, -350], backElbow: [60, -290], backHand: [60, -350] } }, { at: wd("64b", PB, "Easier") - 4, a: { ...ARMS.down, frontElbow: [130, -260], frontHand: [86, -210] } }]}
        moves={[sweatDrop({ at: TINY, len: 30 }), punchlineHold({ at: TINY + 6, len: 38 })]}
      />
      {/* the press bench pops up and scribbles it all down */}
      {[[1060, 0], [1330, 1]].map(([x, i]) => (
        <Performer key={i} c={i ? COWORKER_PRESS : SUPERVISOR} x={x} y={1150 + 700 * (1 - pop) + (i ? 20 : 0)} s={1.18} f={-1} seed={`press${i}`} from={SCRATCH}
          e={[{ at: -1e9, e: xp(X.focused, { look: [0.6, 0.9] }) }, { at: TINY + 6 + i * 5, e: xp(X.smug, { look: [1, 0] }), take: true }, { at: TINY + 22 + i * 4, e: xp(X.focused, { look: [0.6, 0.9] }) }]}
          arms={{ frontElbow: [120, -270], frontHand: [150 + (f < TINY + 6 || f > TINY + 24 ? scrib(i) * 0.6 : 0), -330 + (f < TINY + 6 || f > TINY + 24 ? scrib(i) * 0.4 : 0)], backElbow: [60, -270], backHand: [150, -290] }}
          frontProp={<g transform="rotate(200) scale(0.8)"><Pen /></g>} backProp={<Notebook a={-8} />} />
      ))}
    </Shot>
  );
};
const COWORKER_PRESS: CastMember = { ...COWORKER_A, outfit: "suit", tie: "#2E3A55", height: 1.0 };

// ---------- 65: "Duveen didn't take me seriously." ----------
const CUT65 = lineOn(P5A) - 5;
export const LAUGH = lineOff(P5B) + 2;
const CUT_LAUGH = LAUGH + 1;
const CUT_P65 = LAUGH + 27;
const London: React.FC = () => (
  <Shot from={R65} to={CUT65} set={<CourtWall light={1100} />} cam={[cut(R65, V_C), push(R65 + 1, 90, [1280, 480, 1.58])]} fg={<RailBalloon size={0.2} />}>
    <Performer c={PROSECUTOR} x={1430} y={1240} s={1.5} f={-1} lines={[LON]} seed="pros65"
      e={[
        { at: -1e9, e: xp(X.smug, { look: [1, 0] }) },
        { at: wd("65", LON, "London") - 3, e: xp(X.eyebrow, { look: [1, 0.1] }), take: true },
        { at: wd("65", LON, "Duveen") - 3, e: xp(X.triumph, { look: [1, 0.1], lid: 0.5 }), take: true },
        { at: lineOff(LON) + 1, e: xp(X.smug, { look: [1, 0.1], tilt: 8 }) },
      ]}
      arms={[{ at: -1e9, a: { ...ARMS.behindBack, frontBehind: false } }, { at: wd("65", LON, "London") - 5, a: ARMS.chin }, { at: wd("65", LON, "Duveen") - 5, a: { ...ARMS.down, frontElbow: [140, -340], frontHand: [215, -380] }, ease: "pop" }]}
      moves={[headTilt({ at: wd("65", LON, "London"), deg: -7, len: 30 })]} pose={[{ at: wd("65", LON, "Duveen") - 5, p: { lean: 9 } }]} />
  </Shot>
);
const NotMe: React.FC = () => {
  const f = useFilmFrame();
  const slam = wd("65", P5A, "false") - 1;
  return (
    <Shot from={CUT65} to={CUT_LAUGH} set={<CourtWall />}
      cam={[cut(CUT65, V_P), push(CUT65 + 1, 60, [738, 475, 1.34]), push(lineOff(P5A) + 4, 14, [745, 470, 1.4], "smooth"), push(lineOn(P5B), 50, [760, 465, 1.48])]} camFx={[shake(slam, 14, 10)]}
      fg={<g transform={`translate(${4 * wobble(f, slam, 14, 3)} 0)`}><Cage /><RailBalloon size={0.2} a={10 * wobble(f, slam, 30, 3)} /></g>}
    >
      <Peruggia seed="notme" lines={[P5A, P5B]}
        e={[
          { at: -1e9, e: xp(X.sidelong, { look: [1, 0], sweat: false }) },
          { at: lineOn(P5A) - 2, e: xp(X.shocked, { look: [0.9, 0] }), take: true, dur: 4 },
          { at: wd("65", P5A, "Sell") - 3, e: xp(X.offended, { look: [1, 0] }), take: true },
          { at: wd("65", P5A, "English") - 2, e: xp(X.offended, { look: [0.5, -0.8], lid: 0.7, tilt: -16 }) },
          { at: wd("65", P5A, "Who") - 3, e: xp(X.panic, { look: [1, 0.1], sweat: false, tremble: false }), take: true },
          { at: wd("65", P5A, "says"), e: xp(X.panic, { look: [-0.9, 0.1], sweat: false, tremble: false }), dur: 4 },
          { at: slam - 8, e: xp(X.stern, { look: [1, 0], brows: [[-0.6, 0.3], [-0.6, 0.3]] }), take: true },
          { at: lineOff(P5A) + 3, e: xp(X.bored, { look: [0.9, 0.4], lid: 0.4 }), dur: 9 }, // the beat: something still rankles
          { at: lineOn(P5B) - 2, e: xp(X.hurt, { look: [0.9, 0.2] }), take: true },
        ]}
        arms={[
          { at: -1e9, a: armsRail }, { at: lineOn(P5A) - 4, a: { ...ARMS.down, frontElbow: [120, -280], frontHand: [40, -330], backElbow: [60, -270], backHand: [20, -300] }, dur: 5 },
          { at: wd("65", P5A, "Sell") - 3, a: armsOut }, { at: wd("65", P5A, "English") - 3, a: { ...armsHeart, backElbow: [-120, -330], backHand: [-170, -420] } },
          { at: wd("65", P5A, "Who") - 3, a: armsOut }, { at: slam - 7, a: { ...armsRail, frontElbow: [140, -420], frontHand: [170, -540] }, dur: 5 }, { at: slam - 1, a: armsRail, dur: 2, ease: "in" },
          { at: lineOn(P5B) - 3, a: { ...ARMS.down, frontElbow: [140, -310], frontHand: [170, -390] } }, { at: wd("65", P5B, "seriously") - 2, a: armsHeart },
        ]}
        moves={[impact({ at: slam }), hop({ at: lineOn(P5A) - 2, height: 24, air: 7 })]}
      />
    </Shot>
  );
};
const LAUGHERS: CastMember[] = [GENT, LADY, DINER, DETECTIVE];
const Crowd: React.FC = () => {
  const f = useFilmFrame();
  return (
    <Shot from={CUT_LAUGH} to={CUT_P65} set={<CourtWall light={800} />} cam={[cut(CUT_LAUGH, [960, 530, 1.1]), push(CUT_LAUGH + 1, 30, [960, 520, 1.2])]} camFx={[shake(CUT_LAUGH + 1, 10, 24)]}
      fg={<HaHa f={f} at={CUT_LAUGH + 2} items={[[560, 170, 110], [1180, 190, 130], [1560, 150, 100]]} />}
    >
      {LAUGHERS.map((c, i) => {
        const j = Math.abs(Math.sin(f * 0.5 + i * 1.3));
        return <Performer key={i} c={c} x={250 + i * 475} y={1310 - 26 * j + (i % 2) * 40} s={1.45} f={i < 2 ? 1 : -1} seed={`laugh${i}`} blinks={false}
          e={i === 2 ? xp(X.laugh, { tilt: -14 + 8 * j }) : xp(i % 2 ? X.laugh : X.chuckle, { mouth: j > 0.5 ? "cheer" : "grin", tilt: -6 + 10 * j })}
          lean={(i % 2 ? -8 : 8) * j} arms={i === 1 ? { ...ARMS.down, frontElbow: [120, -300], frontHand: [80, -420] } : i === 3 ? { ...ARMS.down, frontElbow: [130, -270], frontHand: [40 + 16 * j, -260] } : { ...ARMS.armsFolded }} />;
      })}
    </Shot>
  );
};
const DontGetIt: React.FC = () => {
  const f = useFilmFrame();
  const join = CUT_P65 + 13;
  return (
    <Shot from={CUT_P65} to={R66} set={<CourtWall />} cam={[cut(CUT_P65, [720, 500, 1.34]), push(CUT_P65 + 1, 40, [738, 490, 1.44])]} fg={<Cage />}>
      <Peruggia seed="dontget" lines={[]}
        e={[
          { at: -1e9, e: xp(X.confused, { look: [1, 0] }) },
          { at: CUT_P65 + 6, e: xp(X.confused, { look: [-0.8, 0], tilt: 8 }), dur: 5 },
          { at: join, e: xp(X.casual, { look: [1, 0], mouth: "forced", sweat: false, brows: [[0.9, 1.1], [0.5, 0.4]] }), take: true, dur: 5 }, // joins in, just in case
          { at: join + 15, e: xp(X.confused, { look: [0, 0], mouth: "flat", tilt: -4 }), dur: 5 },
        ]}
        arms={[{ at: -1e9, a: ARMS.down }, { at: CUT_P65 + 5, a: armsOut }, { at: join, a: { ...ARMS.shrug } }, { at: join + 14, a: ARMS.down }]}
        moves={[punchlineHold({ at: join + 2, len: 36 })]}
      />
      {[[1030, LADY], [1300, GENT]].map(([x, c], i) => {
        const j = Math.abs(Math.sin(f * 0.5 + i * 1.6));
        return <Performer key={i} c={c as CastMember} x={x as number} y={1250 - 22 * j} s={1.25} f={-1} seed={`lg${i}`} blinks={false} e={xp(X.laugh, { mouth: j > 0.5 ? "cheer" : "grin", tilt: -8 + 10 * j })} lean={-6 * j} arms={{ ...ARMS.down, frontElbow: [120, -330], frontHand: [190, -390] }} frontProp={<Finger a={0} />} />;
      })}
    </Shot>
  );
};

// ---------- 66: nobody wants this man found guilty (well: nearly nobody) ----------
const WEEP = wd("66", LAW, "found") - 2;
const CUT_HAND = lineOff(LAW) + 4; // the prosecutor
const CUT_WEEP = CUT_HAND + 44;
const CUT_SIGH = CUT_WEEP + 27;
export const CLAPS = [0, 9, 18].map((d) => CUT_WEEP - 12 + d);
const Hanky: React.FC<{ f: number }> = ({ f }) => {
  const honk = bump((f - WEEP) % 22, 10, 10);
  return (
    <g transform={`translate(${PP.x + 78} 622) scale(${ramp(f, WEEP + 2, WEEP + 8, "pop")}) translate(0 ${6 * Math.sin(f * 0.6)})`}>
      <path d={`M -170 -70 Q -60 -116 60 -84 Q 180 -100 220 -50 Q 190 40 ${230 + 60 * honk} ${170 + 20 * honk} Q 120 130 60 ${230 + 40 * honk} Q 10 160 -80 220 Q -100 120 -190 130 Q -150 40 -170 -70 Z`} {...inked("#FBF8F0", 5)} />
      <path d="M -90 -40 Q -60 40 -100 120 M 20 -50 Q 10 60 40 150 M 120 -40 Q 110 40 160 110" {...st(4, "#CFC7B6")} />
      <circle cx={-158} cy={-62} r={34} {...inked("#D7A276", 5)} /><circle cx={200} cy={-56} r={34} {...inked("#D7A276", 5)} />
      {honk > 0.3 ? <g opacity={honk}><path d="M 250 -20 l 60 -24 M 262 30 l 66 4 M 246 80 l 58 30" {...st(8)} /></g> : null}
      {[0, 1, 2].map((i) => { const t = ((f + i * 9) % 26) / 26; return <path key={i} transform={`translate(${-190 - 70 * t + i * 8} ${-60 - 40 * Math.sin(t * Math.PI) + 150 * t * t})`} d="M 0 -18 C 9 -6 12 4 0 12 C -12 4 -9 -6 0 -18 Z" {...inked("#9AD4EA", 3)} />; })}
    </g>
  );
};
const weeper = (
  <Peruggia seed="weep" lines={[]} blinks={false}
    e={[{ at: -1e9, e: xp(X.hurt, { look: [1, 0], mouth: "wavy" }) }, { at: WEEP, e: xp(X.weep, {}), take: true }]}
    arms={[{ at: -1e9, a: armsRail }, { at: WEEP, a: { frontElbow: [130, -300], frontHand: [206, -438], backElbow: [-110, -300], backHand: [-64, -434] } }]}
    moves={[tremble({ at: WEEP + 4, len: 120, intensity: 1.2 })]} />
);
/** LAWYER without the floating hair tuft of the kit's "messy" hair (it reads as a crown in close-up). */
const LAWYER_N: CastMember = { ...LAWYER, look: { ...LAWYER.look, hair: "short" } };
const LawyerShot: React.FC = () => {
  const f = useFilmFrame();
  return (
    <Shot from={R66} to={CUT_HAND} set={<CourtWall light={1100} />} cam={[cut(R66, V_C), push(R66 + 4, WEEP - R66 - 8, [1280, 480, 1.5]), push(WEEP - 2, 14, [960, 540, 1.02], "smooth")]} fg={<><Cage />{f > WEEP ? <Hanky f={f} /> : null}</>}>
      {weeper}
      <Performer c={LAWYER_N} x={1470} y={1240 + 300 * (1 - ramp(f, R66, R66 + 9, "out"))} s={1.5} f={-1} lines={[LAW]} seed="lawyer"
        e={[
          { at: -1e9, e: xp(X.hurt, { look: [0.8, -0.2] }) },
          { at: wd("66", LAW, "nobody") - 3, e: xp(X.hurt, { look: [0.6, -0.8], lid: 0.5, brows: [[1, 0], [1, 0]] }), take: true },
          { at: WEEP - 2, e: xp(X.weep, { lid: 0.6, look: [0.8, 0.2] }), take: true },
        ]}
        arms={[{ at: -1e9, a: ARMS.down }, { at: R66 + 8, a: armsHeart }, { at: wd("66", LAW, "nobody") - 4, a: { ...armsHeart, backElbow: [-130, -420], backHand: [-160, -550] } }, { at: WEEP - 4, a: { ...ARMS.down, frontElbow: [150, -370], frontHand: [250, -420], backElbow: [-46, -282], backHand: [30, -320] } }]}
        moves={[nod({ at: wd("66", LAW, "nobody") })]}
      />
    </Shot>
  );
};
const Clappers: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {[850, 1040, 1230].map((x, i) => {
      const o = 40 * Math.abs(Math.sin(f * 0.62 + i * 1.1));
      return (
        <g key={x} transform={`translate(${x} ${720 + (i % 2) * 36})`}>
          {[-1, 1].map((q) => <g key={q} transform={`translate(${q * (20 + o)} 0) scale(${-q} 1)`}><path d="M 0 30 Q -30 130 -60 330" {...st(66)} /><path d="M 0 30 Q -30 130 -60 330" {...st(54, ["#4A4458", "#8A6F9A", "#5C5446"][i])} /><g transform="scale(1.45) rotate(8)"><Palm /></g></g>)}
          {o < 12 ? <path d="M -70 -110 l -26 -30 M 0 -126 l 0 -40 M 70 -110 l 26 -30" {...st(7)} /> : null}
        </g>
      );
    })}
  </g>
);
const HANDY = { x: 1010, y: 1260, s: 1.62, f: -1 as const, c: PROSECUTOR };
const HandShot: React.FC = () => {
  const f = useFilmFrame();
  const up = ramp(f, CUT_WEEP - 13, CUT_WEEP - 5, "pop"); // the applause arrives in front of him
  return (
    <Shot from={CUT_HAND} to={CUT_WEEP} set={<CourtWall light={1100} />} cam={[cut(CUT_HAND, [930, 490, 1.28]), push(CUT_HAND + 1, 42, [930, 480, 1.4])]}
      fg={up > 0 ? <g transform={`translate(-70 ${420 * (1 - up)})`}><Clappers f={f} /></g> : undefined}>
      <Performer c={PROSECUTOR} x={HANDY.x} y={HANDY.y} s={HANDY.s} f={-1} lines={[]} seed="pros66"
        e={[
          { at: -1e9, e: xp(X.sidelong, { look: [0.9, 0], mouth: "flat" }) },
          { at: CUT_HAND + 9, e: xp(X.sidelong, { look: [-0.9, 0], mouth: "flat" }), dur: 5 },
          { at: CUT_HAND + 17, e: xp(X.polite, { look: [0, 0], mouth: "tiny", lid: 0.25, brows: [[0.7, 0.4], [0.7, 0.4]] }), dur: 5, take: true },
          { at: CUT_WEEP - 12, e: xp(X.deflated, { look: [0.5, 0.6], mouth: "flat", lid: 0.5 }), dur: 5 },
        ]}
        arms={[
          { at: -1e9, a: ARMS.down },
          { at: CUT_HAND + 5, a: { ...ARMS.down, frontElbow: [150, -280], frontHand: [215, -380] }, dur: 11, ease: "soft" },
          { at: CUT_HAND + 18, a: { ...ARMS.down, frontElbow: [165, -330], frontHand: [215, -520] }, dur: 9, ease: "soft" },
          { at: CUT_WEEP - 9, a: { ...ARMS.down, frontElbow: [150, -280], frontHand: [205, -400] }, dur: 8, ease: "soft" },
        ]}
        frontProp={f >= CUT_HAND + 5 ? <Finger a={-90} skin="#E3AE84" /> : undefined}
        moves={[headTilt({ at: CUT_HAND + 18, deg: 5, len: 14 })]} />
    </Shot>
  );
};
const WeepShot: React.FC = () => {
  const f = useFilmFrame();
  return (
    <Shot from={CUT_WEEP} to={CUT_SIGH} set={<CourtWall />} cam={[cut(CUT_WEEP, [660, 500, 1.45]), push(CUT_WEEP + 1, 30, [662, 500, 1.55])]} fg={<><Cage /><Hanky f={f} /><Clappers f={f} /></>}>
      {weeper}
    </Shot>
  );
};
const SighShot: React.FC = () => (
  <BenchShot from={CUT_SIGH} to={R67} lines={[]} zzz={false}
    e={[{ at: -1e9, e: xp(X.bored, { look: [0.8, 0.2] }) }, { at: CUT_SIGH + 3, e: xp(X.tired, {}), dur: 6 }]}
    arms={[{ at: -1e9, a: ARMS.down }, { at: CUT_SIGH + 3, a: { ...ARMS.down, frontElbow: [170, -360], frontHand: [84, -478] }, dur: 7 }]}
    moves={[punchlineHold({ at: CUT_SIGH + 10, len: 30 })]}
    sideE={[[{ at: -1e9, e: xp(X.weep, { mouth: "frown" }) }], [{ at: -1e9, e: xp(X.shocked, { look: [1, 0.1], mouth: "o" }) }]]} />
);

export const COURT_SFX = [
  ...FLASHES.slice(2).map((t) => ({ at: t + 1, file: "episodes/005/sfx/shutter.wav", gain: 0.38 })),
  { at: CUT63 + 3, file: "episodes/005/sfx/rubber_stretch.wav", gain: 0.3 },
  { at: CARTS + 2, file: "sfx/pop.wav", gain: 0.25 },
  { at: KING + 3, file: "sfx/whoosh.wav", gain: 0.28 },
  { at: LAND + 2, file: "episodes/002/sfx/splat.wav", gain: 0.3 },
  { at: lineOn(PB) - 4, file: "episodes/005/sfx/rubber_stretch.wav", gain: 0.22 },
  { at: wd("64b", PA, "big") + 2, file: "episodes/002/sfx/whump_buckle.wav", gain: 0.3 },
  { at: SCRATCH + 6, file: "episodes/005/sfx/scritch.wav", gain: 0.35 },
  { at: TINY + 1, file: "episodes/002/sfx/hide_squeak.wav", gain: 0.4 },
  { at: wd("65", P5A, "false") + 1, file: "sfx/v2_clang.wav", gain: 0.25 },
  { at: CUT_P65 + 2, file: "episodes/002/sfx/crew_laugh_2.wav", gain: 0.28 },
  { at: WEEP + 10, file: "episodes/002/sfx/balloon_wheeze.wav", gain: 0.14 },
  ...CLAPS.map((t) => ({ at: t, file: "episodes/004/sfx/tap_tap.wav", gain: 0.3 })),
];
export const CourtShots = (): React.ReactElement[] => [
  <WideCourt key="w" />, <PoseShot key="pose" />, <JudgeWhy key="j1" />, <ForItaly key="fi" />, <FrancisShot key="fr" />, <JudgeWhich key="j2" />, <CarryShot key="ca" />,
  <London key="lo" />, <NotMe key="nm" />, <Crowd key="cr" />, <DontGetIt key="dg" />, <LawyerShot key="la" />, <HandShot key="ha" />, <WeepShot key="we" />, <SighShot key="si" />,
];
void freeze; void noise;
