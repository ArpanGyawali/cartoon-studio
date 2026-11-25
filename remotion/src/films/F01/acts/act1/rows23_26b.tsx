// Rows 23-26b: nobody notices. The chief laughs, Monday passes, Béroud waits, the guard goes pale, the pen falls.
import React from "react";
import { INK, inked, type Expr } from "../../../../sketch/kit";
import { bump, clamp01, cut, doubleTake, drift, EASE, freeze, headTilt, hop, impact, jawDrop, lerp, nod, noise, punchIn, punchlineHold, push, ramp, shake, smugThumb, sweatDrop, tremble, wobble } from "../../../../rigs/moves";
import { Cam, DaysMissing, Glow, SignText } from "../../../../sets/f01/common";
import { PeriodOffice } from "../../../../sets/f01/PeriodOffice";
import { Canvas, Hooks } from "../../../../sets/f01/Paintings";
import { SalonCarre } from "../../../../sets/f01/SalonCarre";
import { ARMS, X, xp, type CastMember } from "../../cast/Person";
import { BEROUD, CHIEF, CLEANER, CLERK_PARIS, CURATOR, GENT, GUARD, GUARD_PALE, PHOTOGRAPHER, PLUMBER } from "../../cast/cast";
import { Brush, Duster, Notebook, Palm, Pen, Pliers } from "../../props";
import { TimeCard, WallClock } from "../../sb/actA";
import { lineOff, lineOn, rowFrom, rowTo, useFilmFrame } from "../../anim/clock";
import { reachFront } from "../../anim/ik";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import { arc, bob, Burst, Dust, Flash, gulp, jolt, laughShake, Notes, Pop, pop, Snore, st, W } from "./parts";

const R23 = rowFrom("23");
const R24 = rowFrom("24");
const R25 = rowFrom("25");
const R26 = rowFrom("26");
const R26B = rowFrom("26b");
const END = rowTo("26b");

// ---------- row 23 ----------
const C23 = "r023_chief";
export const Row23: React.FC = () => {
  const f = useFilmFrame();
  const away = lineOff(C23) + 8;
  return (
    <Shot from={R23} to={R24} clamp={false}
      set={<SalonCarre spot="empty" />}
      cam={[
        cut(R23, [1130, 480, 1.3]),
        push(R23 + 2, W(C23, "bosses") - R23, [1180, 480, 1.4]),
        push(W(C23, "they") - 4, 14, [1220, 460, 1.62], "smooth"),
        push(away, R24 - away, [1150, 480, 1.36], "smooth"),
      ]}
      overlay={<Pop f={f} at={R23} out={R23 + 44} x={0} y={0}><TimeCard text="8:35 a.m." x={70} y={70} /></Pop>}
    >
      <Performer c={CHIEF} x={1480} y={1053} s={1.25} f={-1} lines={[C23]} seed="chief23" mouthStyle="smile"
        path={[{ at: R23 - 10, x: 1380, dur: 16, ease: "out", gait: "walk" }, { at: away, x: 2160, dur: 42, ease: "in", gait: "walk" }]}
        e={[
          { at: -1e9, e: xp(X.smile, { look: [1, -0.3], mouth: "o" }) },
          { at: lineOn(C23) - 4, e: xp(X.eyebrow, { look: [1, -0.4] }), dur: 3 },
          { at: lineOn(C23), e: xp(X.laugh, { tilt: -12 }), take: true },
          { at: W(C23, "bosses") - 4, e: xp(X.smug, { look: [0.6, -0.8], mouth: "grin" }) },
          { at: W(C23, "they") - 4, e: xp(X.triumph, { look: [0.2, 0], lid: 0.2 }), take: true },
          { at: lineOff(C23) - 2, e: X.laugh, take: true },
          { at: away + 18, e: xp(X.chuckle, { lid: 0.9 }) },
        ]}
        arms={[
          { at: -1e9, a: ARMS.behindBack },
          { at: lineOn(C23) - 2, a: { ...ARMS.hips, frontElbow: [150, -330], frontHand: [240, -400] }, dur: 6 },
          { at: W(C23, "bosses") - 3, a: { ...ARMS.hips, frontElbow: [130, -420], frontHand: [160, -560] }, dur: 8 }, // upstairs
          { at: W(C23, "they") - 4, a: { ...ARMS.hips, frontElbow: [120, -270], frontHand: [40, -320] }, dur: 8 }, // us!
          { at: lineOff(C23) - 2, a: { frontElbow: [110, -260], frontHand: [60, -250], backElbow: [-100, -290], backHand: [-20, -240] }, dur: 8 }, // holds his belly
        ]}
        moves={[jolt({ at: lineOn(C23), intensity: 0.4 }), laughShake({ at: lineOn(C23), len: 30 }), laughShake({ at: lineOff(C23) - 3, len: 60, intensity: 1.3 })]} />
    </Shot>
  );
};

// ---------- row 24: Monday passes ----------
const N24 = "r024_narrator";
const CLEAN = R24 + 36;
const DUSTS = [CLEAN + 4, CLEAN + 10, CLEAN + 16, CLEAN + 22];
const HX = [960 - 126, 960 - 81, 960 + 81, 960 + 126];
export const Row24: React.FC = () => {
  const f = useFilmFrame();
  const day = clamp01((f - R24) / 40);
  const sunX = lerp(-200, 2100, day);
  const di = Math.max(0, DUSTS.findIndex((t) => f < t + 5));
  const D = DUSTS.filter((t) => f >= t - 3).length;
  const hx = D === 0 ? 1080 : lerp(HX[Math.max(0, D - 1)], HX[Math.min(3, D)], ramp(f, DUSTS[Math.min(3, D)] - 4, DUSTS[Math.min(3, D)] + 1));
  void di;
  const C = { x: 1210, y: 1100, s: 1.25, f: -1 as const, c: CLEANER };
  const hand: [number, number] = [hx + 190, 400 + 10 * Math.sin(f * 1.4)];
  return (
    <Shot from={R24} to={R25} clamp={false}
      set={
        <g>
          <SalonCarre spot="empty" />
          <path d={`M ${sunX - 160} -100 L ${sunX + 120} -100 L ${sunX + 420 - 500 * day} 1000 L ${sunX + 40 - 500 * day} 1000 Z`} fill="#FFF1C2" opacity={0.32 * Math.sin(day * Math.PI)} />
        </g>
      }
      cam={[cut(R24, [960, 460, 1.28]), push(R24 + 1, 34, [960, 440, 1.4]), push(CLEAN - 2, 12, [1030, 440, 1.62], "smooth"), push(CLEAN + 12, 30, [1040, 440, 1.7])]}
      overlay={<g transform={`translate(1500 690) scale(${pop(f, W(N24, "nobody") + 2)}) rotate(${6 * wobble(f, W(N24, "nobody") + 6, 18)})`}><DaysMissing n={1} x={-125} y={-70} s={1.25} /></g>}
    >
      {/* guards go by like the hands of a clock */}
      {[0, 1, 2, 3].map((i) => {
        const t = (f - R24 - i * 8) / 18;
        if (t < 0 || t > 1) return null;
        const dir = i % 2 ? -1 : 1;
        return (
          <g key={i} opacity={0.72}>
            {[0.06, 0.03].map((d) => <g key={d} opacity={0.25}><Performer c={GUARD} x={dir > 0 ? lerp(-100, 2050, t - d) : lerp(2050, -100, t - d)} y={1070} s={1.2} f={dir as 1 | -1} seed={`tg${i}`} e={xp(X.bored, { look: [1, 0.1] })} arms={ARMS.behindBack} blinks={false} /></g>)}
            <Performer c={GUARD} x={dir > 0 ? lerp(-100, 2050, t) : lerp(2050, -100, t)} y={1070} s={1.2} f={dir as 1 | -1} seed={`tg${i}`} e={xp(X.bored, { look: [1, 0.1] })} arms={ARMS.behindBack} blinks={false}
              moves={[(ff) => ({ dy: -10 * Math.abs(Math.sin(ff * 0.9)) })]} />
          </g>
        );
      })}
      <rect x={-400} y={-400} width={2720} height={2000} fill="#4A3E78" opacity={0.34 * ramp(f, R24 + 22, CLEAN + 4)} />
      {f >= CLEAN - 14 ? (
        <Performer c={CLEANER} x={lerp(1700, C.x, ramp(f, CLEAN - 14, CLEAN, "out"))} y={C.y} s={C.s} f={-1} seed="clean"
          e={[{ at: -1e9, e: xp(X.focused, { look: [1, -0.9], lid: 0.3, mouth: "tiny" }) }, { at: DUSTS[3] + 6, e: xp(X.smile, { look: [0.8, -0.6], lid: 0.5 }), take: true }]}
          arms={f >= CLEAN - 2 ? { ...reachFront(C, hand, -1), backElbow: [-108, -300], backHand: [-74, -236] } : ARMS.hips}
          frontProp={<g transform="rotate(180) scale(0.9 -0.9)"><Duster a={8 * Math.sin(f * 1.4)} /></g>} 
          moves={[bob({ at: CLEAN, len: 40, amp: 4, speed: 0.7 })]} />
      ) : null}
      {DUSTS.map((t, i) => <g key={i}><Dust f={f} at={t} x={HX[i]} y={345} s={0.4} len={12} /><g transform={`translate(${HX[i] + 8} 330) scale(${0.7 * Math.sin(clamp01((f - t - 4) / 14) * Math.PI)})`}><path d="M 0 -40 Q 5 -5 40 0 Q 5 5 0 40 Q -5 5 -40 0 Q -5 -5 0 -40 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g></g>)}
    </Shot>
  );
};

// ---------- rows 25-26 ----------
const BL = "r025_beroud";
const GL = "r025_guard";
const G26 = "r026_guard";
const N26 = "r026_narrator";
const CUT_G25 = lineOn(GL) - 6;
const WAIT = lineOff(GL) + 8; // the long wait (time-lapse clock)
const HOOKS_CUT = lineOn(N26) - 6;
const JAW = lineOff(G26) + 2;
const OFFICE = lineOff(N26) + 14;
const EaselF: React.FC<{ x: number; y: number; s?: number; sketch?: number }> = ({ x, y, s = 1, sketch = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 0 L -20 -560 M 110 0 L 20 -560 M 0 -540 L 60 0" {...st(16)} />
    <path d="M -110 0 L -20 -560 M 110 0 L 20 -560 M 0 -540 L 60 0" {...st(8, "#9A7650")} />
    <rect x={-150} y={-500} width={300} height={360} {...inked("#F6F2E6")} />
    {/* he has started: the hooks, beautifully */}
    {sketch > 0.02 ? <g opacity={sketch}>{[-70, -40, 40, 70].map((hx) => <path key={hx} d={`M ${hx} -400 l 0 26 q 0 14 14 12`} {...st(6, "#6B5A4C")} />)}<rect x={-90} y={-370} width={180} height={200} fill="none" stroke="#B8A890" strokeWidth={3} strokeDasharray="10 8" /></g> : null}
    <path d="M -130 -150 L 130 -150" {...st(14)} />
  </g>
);
const B = { x: 1060, y: 1080, s: 1.25 };
const GP = { x: 1560, y: 1080, s: 1.25 };
export const Row25: React.FC = () => {
  const f = useFilmFrame();
  const hrs = lerp(9.1, 11, ramp(f, WAIT, WAIT + 18, "soft"));
  return (
    <Shot from={R25} to={R26} clamp={false}
      set={<g><SalonCarre spot="empty" /><WallClock x={1180} y={176} r={52} h={Math.floor(hrs)} m={Math.floor((hrs % 1) * 60)} /></g>}
      cam={[
        cut(R25, [980, 520, 1.3]),
        push(R25 + 1, CUT_G25 - R25, [1010, 500, 1.4]),
        cut(CUT_G25, [1520, 470, 1.75]), // same thumb, again
        push(CUT_G25 + 1, WAIT - CUT_G25, [1516, 466, 1.84]),
        cut(WAIT, [1050, 460, 1.42]), // he waits
        push(WAIT + 1, R26 - WAIT, [1060, 440, 1.54]),
      ]}
      overlay={<Pop f={f} at={R25 + 1} out={R25 + 36} x={0} y={0}><TimeCard text="Tuesday" x={70} y={70} /></Pop>}
    >
      <EaselF x={790} y={1080} s={0.98} sketch={ramp(f, WAIT, WAIT + 16)} />
      <Performer c={BEROUD} x={B.x} y={B.y} s={B.s} f={f >= W(BL, "she") && f < WAIT ? 1 : -1} lines={[BL]} seed="ber25"
        e={[
          { at: -1e9, e: xp(X.dreamy, { lid: 0.7, mouth: "smile", blush: false }) },
          { at: R25 + 4, e: xp(X.blank, { look: [1, -0.4], mouth: "o", lid: 0 }), take: true, dur: 3 },
          { at: W(BL, "she") - 2, e: xp(X.confused, { look: [1, 0] }), take: true },
          { at: WAIT, e: xp(X.bored, { look: [0.8, -0.9], lid: 0.45, mouth: "flat" }) },
          { at: WAIT + 10, e: xp(X.tired, { mouth: "flat", lid: 0.75 }) },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [110, -330], frontHand: [170, -440], backElbow: [-46, -282], backHand: [-56, -198] } },
          { at: W(BL, "where") - 2, a: { frontElbow: [130, -330], frontHand: [210, -380], backElbow: [-46, -282], backHand: [-56, -198] } },
          { at: WAIT, a: { frontElbow: [110, -290], frontHand: [140, -340], backElbow: [60, -260], backHand: [120, -270] } },
        ]}
        frontProp={<Brush a={f >= WAIT ? -60 + 24 * Math.sin(f * 0.9) : -80} paint="#7A8A5A" />}
        moves={[doubleTake({ at: R25 - 6, intensity: 0.7, beat: 8, len: 18 }), bob({ at: WAIT, len: 30, amp: 4, speed: 0.9 })]} />
      <Performer c={GUARD} x={GP.x} y={GP.y} s={GP.s} f={1} lines={[GL]} seed="g25" to={WAIT}
        e={[{ at: -1e9, e: xp(X.smug, { look: [-0.3, 0.1] }) }, { at: CUT_G25, e: xp(X.smug, { look: [0.5, 0.1], mouth: "smirk" }) }]}
        arms={ARMS.hips}
        moves={[smugThumb({ at: CUT_G25 + 3, len: 44, jerks: 3 }), punchlineHold({ at: lineOff(GL), len: 14 })]} />
    </Shot>
  );
};

export const Row26: React.FC = () => {
  const f = useFilmFrame();
  const brush = clamp01((f - JAW) / 16);
  return (
    <>
      <Shot from={R26} to={HOOKS_CUT} clamp={false}
        set={<g><SalonCarre spot="empty" /><WallClock x={1180} y={176} r={52} h={11} m={0} /></g>}
        cam={[
          cut(R26, [1440, 480, 1.62]),
          push(R26 + 1, JAW - R26 - 2, [1500, 468, 1.86]),
          push(JAW - 1, 6, [1180, 480, 1.5], "whip"), // Béroud's face
          push(JAW + 6, 20, [1150, 470, 1.6]),
        ]}
        camFx={[drift(R26, JAW, 5)]}
      >
        <EaselF x={790} y={1080} s={0.98} sketch={1} />
        <Performer c={BEROUD} x={B.x} y={B.y} s={B.s} f={1} seed="ber26"
          e={[
            { at: -1e9, e: xp(X.smile, { look: [1, 0], lid: 0.3 }) },
            { at: JAW, e: xp(X.shocked, { look: [1, 0], mouth: "o" }), take: true, dur: 3 },
          ]}
          arms={[{ at: -1e9, a: { frontElbow: [110, -300], frontHand: [160, -380], backElbow: [-46, -282], backHand: [-56, -198] } }, { at: JAW, a: { frontElbow: [130, -300], frontHand: [190, -330], backElbow: [-100, -300], backHand: [-140, -340] }, dur: 5 }]}
          frontProp={f < JAW ? <Brush a={-80} paint="#7A8A5A" /> : undefined}
          moves={[jawDrop({ at: JAW + 1, len: 30, intensity: 0.8 }), jolt({ at: JAW, intensity: 0.5 })]} />
        {f >= JAW && brush < 1 ? <g transform={`translate(${1260 + 20 * brush} ${600 + 420 * brush * brush}) rotate(${-80 + 300 * brush})`}><Brush paint="#7A8A5A" /></g> : null}
        <Performer c={GUARD_PALE} x={1900} y={GP.y} s={GP.s} f={-1} lines={[G26]} seed="g26" idle={0.5}
          path={[{ at: R26 - 16, x: 1560, dur: 20, ease: "out", gait: "walk" }]}
          e={[
            { at: -1e9, e: xp(X.pale, { look: [0.2, 0.1], mouth: "wavy", eyeScale: 1.3, pupilScale: 0.35, lid: 0 }) },
            { at: lineOn(G26), e: xp(X.pale, { look: [1, 0], eyeScale: 1.3, pupilScale: 0.35, lid: 0.05 }) },
            { at: lineOff(G26), e: xp(X.sinking, { look: [0.6, 0.2], mouth: "wavy", eyeScale: 1.3, pupilScale: 0.32 }) },
          ]}
          arms={{ frontElbow: [110, -270], frontHand: [50 + 5 * Math.sin(f * 0.8), -320], backElbow: [80, -280], backHand: [70 - 5 * Math.sin(f * 0.8), -330] }}
          moves={[tremble({ at: R26, len: 70, intensity: 1 }), sweatDrop({ at: R26 + 4, len: 24 }), sweatDrop({ at: lineOff(G26) - 10, len: 26 }), gulp(lineOff(G26) + 4), (ff) => ({ hatLift: 6 * Math.abs(Math.sin(ff * 0.6)) })]} />
      </Shot>
      {/* the four hooks */}
      <Shot from={HOOKS_CUT} to={OFFICE} clamp={false}
        set={<g><SalonCarre spot="empty" /><rect x={-400} y={-400} width={2720} height={2000} fill="#1B1430" opacity={0.42 * ramp(f, HOOKS_CUT + 4, HOOKS_CUT + 30)} /><Glow id="a1hook" cx={960} cy={450} r={480} color="#FFE9B8" o={0.5 * ramp(f, HOOKS_CUT + 6, HOOKS_CUT + 30)} /><Hooks cx={960} y={300} spread={252} s={1.2} /></g>}
        cam={[cut(HOOKS_CUT, [960, 480, 1.4]), push(HOOKS_CUT + 1, OFFICE - HOOKS_CUT, [960, 450, 2.3], "soft")]}
      >
        {/* a fly lands on a hook, finds nothing, leaves */}
        {(() => { const t = clamp01((f - HOOKS_CUT - 12) / 24); const u = clamp01((f - HOOKS_CUT - 54) / 18); const q = t < 1 ? [lerp(1500, 1040, t) + 26 * Math.sin(f * 0.5), lerp(180, 326, t) + 20 * Math.sin(f * 0.7)] : [lerp(1040, 560, u) + (u > 0 ? 20 * Math.sin(f * 0.6) : 0), lerp(326, 120, u)]; return <g transform={`translate(${q[0]} ${q[1]})`}><ellipse rx={7} ry={5} fill={INK} />{t < 1 || u > 0 ? <path d={`M -2 -4 q -8 ${f % 2 ? -12 : -2} -12 -4 M 2 -4 q 8 ${f % 2 ? -12 : -2} 12 -4`} {...st(2.5, "#6A6A70")} /> : <path d="M -2 -4 l -8 -4 M 2 -4 l 8 -4" {...st(2.5, "#6A6A70")} />}</g>; })()}
      </Shot>
    </>
  );
};

// ---------- row 26b ----------
const CU = "r026b_curator";
const PEN = OFFICE + 24; // the pen slips
const FALL = lineOn(CU) - 5; // we follow it down
const TINK = W(CU, "in") - 12; // it lands at last
const PRESS = TINK + 8;
const WORTH = W(CU, "worthless") - 3;
export const T26B = { PEN, FALL, TINK, PRESS, WORTH, OFFICE, JAW };
const REPORTER_A: CastMember = { ...PHOTOGRAPHER, hat: "bowler", hatColor: "#4A3A30" };

const Office: React.FC = () => {
  const f = useFilmFrame();
  const d = clamp01((f - PEN) / 14);
  return (
    <Shot from={OFFICE} to={FALL} clamp={false}
      set={<Cam cx={1100} cy={520} zoom={1.2}><PeriodOffice dress="curator" desk={false} /></Cam>}
      cam={[cut(OFFICE, [1180, 470, 1.42]), push(OFFICE + 1, PEN - OFFICE, [1150, 460, 1.56]), push(PEN, 8, [1060, 520, 1.5], "smooth")]}
      camFx={[punchIn(PEN - 4, 1.06)]}
      fg={
        <g>
          <rect x={400} y={790} width={1100} height={44} rx={6} {...inked("#5E3E28", 4)} />
          <rect x={430} y={834} width={1040} height={500} {...inked("#6E4A30", 4)} />
          <rect x={1180} y={756} width={150} height={34} {...inked("#F4EEDC", 4)} />
          {f >= PEN ? <g transform={`translate(${770 - 10 * d} ${660 + 520 * d * d}) rotate(${180 * d})`}><Pen /></g> : null}
        </g>
      }
    >
      <Performer c={CLERK_PARIS} x={lerp(1640, 1430, ramp(f, OFFICE - 8, OFFICE + 6, "out"))} y={1180} s={1.4} f={-1} seed="clk"
        e={[{ at: -1e9, e: xp(X.sidelong, { look: [1, 0.1], mouth: "o" }) }, { at: OFFICE + 12, e: xp(X.panic, { look: [1, 0.1], mouth: f % 6 < 3 ? "tiny" : "o" }) }, { at: PEN, e: xp(X.sinking, { look: [0.6, 0] }) }]}
        arms={{ frontElbow: [110, -360], frontHand: [110, -450], backElbow: [-46, -282], backHand: [-56, -198] }} lean={-10}
        moves={[bob({ at: OFFICE, len: PEN - OFFICE, amp: 4, speed: 1.1 })]} />
      <Performer c={CURATOR} x={1030} y={1170} s={1.5} f={-1} stance="sit" seed="cur26" lines={[]} idle={f < PEN ? 1 : 0}
        e={[
          { at: -1e9, e: xp(X.polite, { look: [0.4, 0.6], lid: 0.5 }) },
          { at: OFFICE + 12, e: xp(X.eyebrow, { look: [-0.6, 0] }) },
          { at: PEN - 5, e: xp(X.blank, { eyeScale: 1.45, pupilScale: 0.28, look: [0.1, 0], mouth: "o", lid: 0 }), take: true, dur: 3 },
        ]}
        arms={[{ at: -1e9, a: { frontElbow: [140, -340], frontHand: [172, -386], backElbow: [60, -320], backHand: [150, -300] } }]}
        frontProp={f < PEN ? <g transform={`rotate(${f < PEN - 8 ? 8 * Math.sin(f * 0.6) : 0})`}><Pen /></g> : undefined} propOver
        moves={[freeze({ at: PEN - 5, len: 60, intensity: 0.5 }), (ff) => (ff > OFFICE + 2 && ff < PEN - 6 ? { tilt: 4 } : null)]} />
    </Shot>
  );
};

/** The pen keeps falling: past the desk, through the Louvre, a long way down. */
const LEVEL_H = 900;
const PenFall: React.FC = () => {
  const f = useFilmFrame();
  const t = clamp01((f - FALL) / (TINK - FALL));
  const depth = lerp(0, 4 * LEVEL_H + 220, t * t * 0.35 + t * 0.65);
  const landed = f >= TINK;
  const Floor: React.FC<{ y: number }> = ({ y }) => <g><rect x={-200} y={y} width={2320} height={70} fill="#6E4A30" stroke="#3A2E26" strokeWidth={4} /><rect x={-200} y={y + 70} width={2320} height={26} fill="#8A6A48" stroke="#3A2E26" strokeWidth={4} /><path d={`M 860 ${y - 4} L 876 ${y + 100} L 1044 ${y + 100} L 1060 ${y - 4} Z`} fill="#1E1812" /></g>;
  return (
    <Shot from={FALL} to={PRESS} clamp={false} set={<rect x={-400} y={-400} width={2720} height={2000} fill="#1E1812" />} cam={[cut(FALL, [960, 540, 1])]} camFx={[shake(TINK, 5, 6)]}
      overlay={<g opacity={ramp(f, FALL + 12, FALL + 18) * (1 - ramp(f, TINK - 4, TINK))}><SignText x={1330} y={220} size={64} color="#F7F3E9" anchor="start" weight={900}>still falling...</SignText></g>}
    >
      <g transform={`translate(0 ${-depth})`}>
        {/* 0: the office */}
        <rect x={-200} y={-400} width={2320} height={1250} fill="#9AA58A" />
        <rect x={300} y={360} width={1320} height={46} rx={6} {...inked("#5E3E28", 4)} /><path d="M 340 406 L 340 820 L 820 820 L 820 406 M 1100 406 L 1100 820 L 1580 820 L 1580 406" {...inked("#6E4A30", 4)} />
        {[480, 600].map((x) => <path key={x} d={`M ${x} 800 l 0 -120 q 40 -10 60 0 l 0 120`} fill="#3A3A40" stroke={INK} strokeWidth={4} />)}
        <Floor y={820} />
        {/* 1: a gallery; the guard knows where everything is */}
        <rect x={-200} y={916} width={2320} height={810} fill="#B0624F" />
        <Canvas x={250} y={1050} w={360} h={260} kind="landscape" /><Canvas x={1330} y={1030} w={300} h={340} kind="sea" />
        <Floor y={1720} />
        <Performer c={GUARD} x={1420} y={1900} s={1.15} f={-1} seed="pf1" e={[{ at: -1e9, e: xp(X.bored, { look: [0.8, -0.8] }) }, { at: FALL + 16, e: xp(X.bored, { look: [0.8, 0.8], brows: [[0.6, 0.7], [0.6, 0.7]] }) }]} arms={ARMS.hips} moves={[smugThumb({ at: FALL + 10, len: 40, jerks: 2 })]} />
        {/* 2: the plumber, still helping */}
        <rect x={-200} y={1816} width={2320} height={810} fill="#C9BDA6" />
        <path d="M -200 1960 L 560 1960 L 560 2200 L 760 2200" {...st(44)} /><path d="M -200 1960 L 560 1960 L 560 2200 L 760 2200" {...st(34, "#9AA58A")} />
        <Performer c={PLUMBER} x={520} y={2790} s={1.15} f={1} seed="pf2" e={[{ at: -1e9, e: xp(X.kind, { look: [0.9, -0.8] }) }, { at: FALL + 36, e: xp(X.beam, { lid: 0.3, look: [0.9, 0.6] }) }]}
          arms={{ ...ARMS.down, frontElbow: [140, -380], frontHand: [170 + 14 * Math.sin(f * 0.6), -500] }} frontProp={<Palm skin="#EDB48C" a={16 * Math.sin(f * 0.6)} />} propOver backProp={<Pliers />} />
        <rect x={-200} y={2616} width={2320} height={110} fill="#1E1812" opacity={0} />
        <Floor y={2620} />
        {/* 3: the cellars */}
        <rect x={-200} y={2716} width={2320} height={1600} fill="#4A4250" />
        {[200, 420, 640, 1220, 1440, 1660].map((x) => <g key={x}><ellipse cx={x} cy={3300} rx={96} ry={130} {...inked("#7A5236", 4)} /><path d={`M ${x - 86} 3250 q 86 30 172 0 M ${x - 86} 3350 q 86 -30 172 0`} {...st(6, "#3A2E26")} /></g>)}
        <path d="M -200 4060 L 2120 4060 L 2120 4600 L -200 4600 Z" fill="#2E2834" stroke="#1B1B1E" strokeWidth={4} />
        {/* a mouse at the very bottom */}
        <g transform="translate(1140 4050)"><ellipse cx={0} cy={-26} rx={46} ry={28} {...inked("#A8A0A0", 4)} /><circle cx={-44} cy={-40} r={24} {...inked("#A8A0A0", 4)} /><circle cx={-40} cy={-66} r={15} {...inked("#D9A8A8", 4)} /><circle cx={-54} cy={-44} r={landed ? 7 : 4} fill={INK} /><path d="M 44 -20 q 50 10 60 -30" {...st(5, "#A8A0A0")} /></g>
        <Floor y={-900} />
      </g>
      {/* the pen itself */}
      <g transform={`translate(${960 + 14 * Math.sin(f * 0.3)} ${landed ? 640 + 0 : lerp(300, 560, t)}) rotate(${landed ? 82 + 10 * wobble(f, TINK, 12) : 180 + 30 * Math.sin(f * 0.24)}) scale(1.35)`}><g transform="translate(6 90)"><Pen /></g></g>
      {!landed ? [-90, 70, 130, -150].map((x, i) => <path key={i} d={`M ${960 + x} ${120 + ((f * 34 + i * 220) % 700)} l 0 -120`} {...st(5, "#F7F3E9")} opacity={0.5} /> ) : null}
      <Burst f={f} at={TINK} x={960} y={680} r={60} n={8} color="#F7F3E9" /><Dust f={f} at={TINK} x={960} y={690} s={0.8} />
    </Shot>
  );
};

const Reporter: React.FC<{ c: CastMember; x: number; y: number; s: number; f: 1 | -1; seed: string; prop?: "cam" | "note"; e?: Expr }> = ({ c, x, y, s, f, seed, prop = "note", e }) => {
  const ff = useFilmFrame();
  return (
    <Performer c={c} x={x} y={y} s={s} f={f} seed={seed}
      e={[{ at: -1e9, e: e ?? xp(X.focused, { look: [1, -0.2], lid: 0.2 }) }, { at: WORTH + 8, e: xp(X.eyebrow, { look: [1, -0.1] }), take: true }]}
      arms={prop === "cam" ? { frontElbow: [130, -360], frontHand: [150, -450], backElbow: [60, -340], backHand: [110, -430] } : { frontElbow: [110, -300], frontHand: [150 + 5 * Math.sin(ff * 0.9), -350 + 5 * Math.cos(ff * 1.1)], backElbow: [60, -280], backHand: [110, -320] }}
      frontProp={prop === "cam" ? <g><rect x={-46} y={-60} width={92} height={70} rx={6} {...inked("#3A3230", 4)} /><circle cx={f * 8} cy={-26} r={22} {...inked("#9AA8B0", 4)} /><path d="M 30 -60 l 0 -50" {...st(7)} /><path d="M -6 -118 L 66 -118 L 56 -92 L 4 -92 Z" {...inked("#D9D2C2", 4)} /></g> : <Notebook a={0} />} propOver
      moves={[bob({ at: PRESS, len: 140, amp: 4, speed: 0.4 })]} />
  );
};
const FLASHES = [W(CU, "private") - 8, W(CU, "picture") - 3, W(CU, "worthless") + 14];
const Press: React.FC = () => {
  const f = useFilmFrame();
  return (
    <Shot from={PRESS} to={END} clamp={false}
      set={<Cam cx={900} cy={480} zoom={1.15}><PeriodOffice dress="curator" desk={false} /></Cam>}
      cam={[
        cut(PRESS, [960, 520, 1.1]),
        push(PRESS + 1, WORTH - PRESS - 4, [950, 500, 1.18]),
        push(WORTH - 2, 10, [920, 440, 1.5], "smooth"),
        push(WORTH + 10, END - WORTH - 10, [915, 432, 1.62]),
      ]}
      overlay={<g>{FLASHES.map((t) => <Flash key={t} f={f} at={t} len={9} o={0.75} />)}</g>}
    >
      <Performer c={CURATOR} x={880} y={1200} s={1.6} f={1} lines={[CU]} seed="curP"
        e={[
          { at: -1e9, e: xp(X.polite, { look: [0.5, 0.1] }) },
          { at: W(CU, "private") - 4, e: xp(X.smug, { look: [0.4, 0], lid: 0.45, mouth: "smile" }) },
          { at: W(CU, "picture") - 4, e: xp(X.polite, { look: [-0.4, 0], lid: 0.4 }) },
          { at: WORTH, e: xp(X.smug, { look: [0.05, 0], lid: 0.5 }), take: true },
          { at: lineOff(CU) + 8, e: xp(X.smug, { look: [0, 0], lid: 0.6, mouth: "smile", tilt: 4 }) },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [120, -290], frontHand: [110, -300], backElbow: [-100, -290], backHand: [-30, -300] } },
          { at: W(CU, "private") - 2, a: { ...ARMS.hips, frontElbow: [140, -320], frontHand: [200, -380] } },
          { at: W(CU, "picture"), a: { ...ARMS.hips, frontElbow: [130, -290], frontHand: [170, -300] } },
          { at: WORTH, a: { ...ARMS.hips, frontElbow: [140, -330], frontHand: [190, -420] }, dur: 6 },
          { at: lineOff(CU) + 6, a: ARMS.behindBack, dur: 12 },
        ]}
        frontProp={f >= WORTH - 2 && f < lineOff(CU) + 4 ? <Palm a={60} skin="#EDBB98" /> : undefined} propOver
        moves={[impact({ at: FLASHES[0] }), headTilt({ at: W(CU, "hands") - 4, deg: -5, len: 24 }), hop({ at: -100, height: 0 }), punchlineHold({ at: lineOff(CU) + 14, len: 24 })]} />
      <Reporter c={REPORTER_A} x={250} y={1330} s={1.35} f={1} seed="rp1" prop="cam" />
      <Reporter c={{ ...GENT, hat: "bowler" }} x={1640} y={1340} s={1.35} f={-1} seed="rp2" />
      {FLASHES.map((t, i) => <Burst key={t} f={f} at={t} x={i % 2 ? 1500 : 420} y={i % 2 ? 640 : 560} r={120} n={12} color="#FFF6C8" w={10} />)}
    </Shot>
  );
};
export const Row26b: React.FC = () => <><Office /><PenFall /><Press /></>;
void R26B; void EASE; void noise; void arc; void bump; void Notes; void Snore; void nod; void laughShake;
