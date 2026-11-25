// Act 2, rows 40-44: the knock (played straight), the letter, the midpoint.
import React from "react";
import { Cam, DaysMissing, newsFont, periodFont } from "../../../../sets/f01/common";
import { PeruggiaRoom, RoomExterior } from "../../../../sets/f01/PeruggiaRoom";
import { MonaLisa } from "../../../../sets/f01/Paintings";
import { Hat } from "../../cast/costume";
import { INK, inked, type Pt } from "../../../../sketch/kit";
import { clamp01, cut, drift, EASE, freeze, lerp, noise, nod, punchIn, punchlineHold, push, ramp, shake, sweatDrop } from "../../../../rigs/moves";
import { ARMS, X, xp } from "../../cast/Person";
import { DETECTIVE, DETECTIVE_B, LADY, PERUGGIA, POLICE } from "../../cast/cast";
import { Candle1911, Notebook, Pen, SoupBowl, Spoon } from "../../props";
import { Chair, FgTable } from "../../sb/helpers";
import { lineOff, lineOn, rowFrom, rowTo, useFilmFrame } from "../../anim/clock";
import { reachFront } from "../../anim/ik";
import { Shot, type SfxCue } from "../../anim/Shot";
import { Burst, ClothedLisa, ek, EnamelPot, NEV, Performer, Pop, Show, spoutOf, st, tk, wd, WithF } from "./kit";

const R40 = rowFrom("40");
const R41 = rowFrom("41");
const R42 = rowFrom("42");
const R43 = rowFrom("43");
const R44 = rowFrom("44");
const END = rowTo("44");

// ---------- row 40: the knock ----------
const N40 = "r040_narrator";
const KNOCK2 = R40 + 9;
const SLIDE = wd(N40, "knocked") + 4; // his eyes slide to the small door
const DOORV = SLIDE + 12;
const LIST = wd(N40, "His") - 6;
const FOUND = wd(N40, "list") - 2;
const BACK40 = FOUND + 12;
/** Room stage: storeroom door at the left (latch at stage 375, 727), table right. */
const RoomSet: React.FC = () => <Cam cx={900} cy={540} zoom={1.25}><PeruggiaRoom light="day" table={false} smallDoor /></Cam>;
export const LATCH: Pt = [385, 727];

const Knock: React.FC = () => {
  const f = useFilmFrame();
  const drip = [R40 + 30, R40 + 52, BACK40 + 6];
  return (
    <Shot
      from={R40}
      to={R41}
      set={<RoomSet />}
      cam={[
        cut(R40, [1250, 560, 1.4]),
        push(R40 + 10, SLIDE - R40 - 10, [1258, 540, 1.56]),
        push(SLIDE + 6, DOORV - SLIDE + 12, [470, 680, 1.56], "smooth"), // his look, travelled: the small door
        push(DOORV + 14, LIST - DOORV - 14, [440, 690, 1.95]),
        cut(BACK40, [1258, 540, 1.6]),
        push(BACK40 + 1, R41 - BACK40, [1258, 530, 1.74]),
      ]}
      camFx={[shake(R40 + 1, 7, 5), shake(KNOCK2 + 1, 7, 5), shake(BACK40 + 1, 9, 5)]}
      fg={
        <g>
          <FgTable x={1010} y={800} w={900} h={400} />
          <g transform={`translate(0 ${f < R40 + 5 || (f >= KNOCK2 && f < KNOCK2 + 4) ? -4 : 0})`}><SoupBowl x={1120} y={812} s={1} /></g>
          {drip.map((d) => { const t = clamp01((f - d) / 9); return t > 0 && t < 1 ? <path key={d} d="M 0 -14 C 7 -4 9 4 0 10 C -9 4 -7 -4 0 -14 Z" fill="#D9A04A" stroke={INK} strokeWidth={3} transform={`translate(1112 ${lerp(650, 772, t * t)})`} /> : null; })}
        </g>
      }
      overlay={<Show from={LIST} to={BACK40}><ListInsert /></Show>}
    >
      <Performer
        c={PERUGGIA} x={1480} y={1220} s={1.62} f={-1} stance="sit" seed="knock" idle={0.25}
        e={[
          ek(NEV, xp(X.neutral, { look: [0.8, 0.6], lid: 0.35, mouth: "o" })),
          tk(R40 + 2, xp(X.unblinking, { look: [0.3, 0], mouth: "o", eyeScale: 1.2, pupilScale: 0.5, brows: [[0.5, 0.2], [0.5, 0.2]] }), { dur: 3 }),
          ek(SLIDE, xp(X.sidelong, { look: [1, 0.15], lid: 0.05, eyeScale: 1.15, pupilScale: 0.6, mouth: "flat", brows: [[0.6, 0], [0.6, 0]] }), { dur: 14, ease: "slow" }),
          tk(BACK40 + 2, xp(X.unblinking, { look: [0.9, 0.1], mouth: "flat", sweat: true, brows: [[0.7, 0.1], [0.7, 0.1]], eyeScale: 1.2 }), { dur: 3 }),
        ]}
        arms={{ frontElbow: [150, -330], frontHand: [165, -432 + 1.5 * noise(f, 3, 5)], backElbow: [80, -300], backHand: [180, -310] }}
        frontProp={<Spoon a={186 + noise(f, 4, 6)} soup />}
        moves={[freeze({ at: R40 + 2, len: R41 - R40, intensity: 0.2 }), sweatDrop({ at: BACK40 + 8, len: 22 })]}
      />
    </Shot>
  );
};
/** The glass company's list; a finger comes down it and stops. */
const ListInsert: React.FC = () => {
  const f = useFilmFrame();
  const t = ramp(f, LIST + 4, FOUND, "soft");
  const row = Math.min(6, Math.floor(t * 6.99));
  const tap = f > FOUND ? 10 * Math.abs(Math.sin((f - FOUND) * 0.55)) : 0;
  const y = 262 + lerp(row, t * 6, 0.35) * 84;
  return (
    <g>
      <rect width={1920} height={1080} fill="#7A5A3E" />
      {[180, 460, 760, 1010].map((v) => <path key={v} d={`M 0 ${v} L 1920 ${v + 20}`} {...st(4, "#6A4C32")} />)}
      <g transform={`rotate(-2 960 500) translate(0 ${lerp(30, 0, ramp(f, LIST, LIST + 10, "out"))})`}>
        <rect x={430} y={40} width={1060} height={1200} {...inked("#F6F0DE", 6)} />
        <text x={960} y={140} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={62} fill="#2A211B">VITRERIE · PERSONNEL</text>
        <path d="M 490 176 L 1430 176 M 490 186 L 1430 186" {...st(4, "#2A211B")} />
        {Array.from({ length: 8 }).map((_, i) => {
          const py = 270 + i * 84;
          if (i === 6) return (
            <g key={i}>
              {f >= FOUND ? <rect x={500} y={py - 50} width={900 * ramp(f, FOUND, FOUND + 6, "out")} height={66} fill="#F2C94C" opacity={0.55} /> : null}
              <text x={530} y={py} fontFamily={newsFont} fontWeight={700} fontSize={58} fill="#2A211B">Peruggia, V.</text>
            </g>
          );
          return <path key={i} d={`M 530 ${py - 14} q 30 -24 60 0 t 60 0 t 60 0 ${i % 2 ? "t 60 0 t 60 0" : "t 60 0 t 60 0 t 60 0"}`} {...st(9, "#8A8070")} />;
        })}
      </g>
      {/* the finger */}
      <g transform={`translate(${880 - tap * 0.4} ${y + 10 - tap}) rotate(-14)`}>
        <path d="M 120 46 L 900 200" {...st(220)} /><path d="M 120 46 L 900 200" {...st(206, "#5C5446")} />
        <rect x={110} y={-60} width={190} height={200} rx={70} {...inked("#D9A27A", 7)} />
        <path d="M 0 0 L 160 4" {...st(66)} /><path d="M 0 0 L 160 4" {...st(52, "#D9A27A")} />
        <path d="M -22 -10 q 18 -14 34 0 l 0 18 q -18 10 -34 0 Z" {...inked("#F3D9C0", 4)} />
      </g>
    </g>
  );
};

// ---------- row 41: the questions ----------
const D41 = "r041_detective";
const P41 = "r041_peruggia";
const CUT_P = lineOn(P41) - 8;
const AFTER = lineOff(P41) + 4; // he nods and writes
const HAND = AFTER + 12; // the hand starts for the latch
const REST = lineOn("r042_narrator") - 2;
const TAKE = wd("r042_narrator", "him") - 2;
const GONE = TAKE + 14;

/** The detective's bowler on its peg over the storeroom door. */
const PEG: Pt = [395, 470];
const PegHat: React.FC<{ show: boolean }> = ({ show }) => (
  <g>
    <path d={`M ${PEG[0]} ${PEG[1]} l 0 20`} {...st(18, "#5E4630")} /><circle cx={PEG[0]} cy={PEG[1] + 18} r={12} {...inked("#7A5A3E", 4)} />
    {show ? <g transform={`translate(${PEG[0] - 6} ${PEG[1] + 120}) scale(0.95)`}><Hat kind="bowler" /></g> : null}
  </g>
);

const Questions: React.FC = () => {
  const f = useFilmFrame();
  const dp = { x: 790, y: 1240, s: 1.42, f: -1 as const, c: DETECTIVE };
  const toLatch = ramp(f, HAND, REST - 2, "slow");
  const toHat = ramp(f, TAKE, TAKE + 8, "smooth");
  const rest: Pt = [650, 900];
  const squeeze = f > REST + 6 && f < TAKE ? 8 * ramp(f, REST + 6, REST + 16, "slow") : 0; // the latch dips under his fingers
  const hat: Pt = [PEG[0] + 70, PEG[1] + 60];
  const hand: Pt = [lerp(lerp(rest[0], LATCH[0] + 14, toLatch), hat[0], toHat), lerp(lerp(rest[1], LATCH[1] + squeeze, toLatch), hat[1], toHat)];
  const taken = f >= TAKE + 9;
  const out = ramp(f, TAKE + 8, GONE, "smooth");
  const hand2: Pt = [lerp(hand[0], 720, out), lerp(hand[1], 520, out)];
  const scrib = f > AFTER - 2 && f < HAND + 4 ? Math.sin(f * 1.3) : 0;
  const scribB = Math.sin(f * 1.15) * (f > lineOn(P41) && f < AFTER + 10 ? 1 : 0);
  return (
    <Shot
      from={R41}
      to={GONE}
      set={<><RoomSet /><PegHat show={!taken} /></>}
      cam={[
        cut(R41, [860, 520, 1.3]),
        push(R41 + 2, CUT_P - R41, [840, 510, 1.42]),
        cut(AFTER - 2, [800, 520, 1.34]), // he writes; he nods
        push(AFTER, HAND - AFTER, [780, 530, 1.4]),
        push(HAND, REST - HAND + 4, [560, 620, 1.62], "smooth"), // down the arm to the latch
        push(REST + 4, TAKE - REST - 4, [500, 650, 2.0], "soft"), // hold your breath
        push(TAKE, 10, [560, 520, 1.5], "smooth"),
      ]}
      camFx={[drift(REST, TAKE, 3)]}
    >
      <Performer
        c={DETECTIVE_B} x={1230} y={1250} s={1.35} f={1} seed="detB2" noHat={false}
        e={[ek(NEV, xp(X.neutral, { look: [1, 0.2], lid: 0.4, mouth: "flat" })), ek(lineOff(D41), xp(X.stern, { look: [1, 0.1], lid: 0.5 })), ek(AFTER, xp(X.focused, { look: [0.7, 0.9] }))]}
        arms={{ frontElbow: [120, -330], frontHand: [170, -400], backElbow: [-60, -330], backHand: [100 + 8 * scribB, -370 + 6 * scribB] }}
        frontProp={<Notebook a={8} />}
      />
      <Performer
        {...dp} speaker="detective" seed="det2" noHat
        e={[
          ek(NEV, xp(X.focused, { look: [-0.5, 0], lid: 0.35 })),
          tk(lineOn(D41) - 4, xp(X.stern, { look: [-1, 0], lid: 0.4 })),
          ek(AFTER, xp(X.focused, { look: [0.5, 0.9], lid: 0.45 })),
          ek(HAND, xp(X.bored, { look: [-0.6, 0], lid: 0.35 }), { dur: 10 }),
          ek(REST + 2, xp(X.stern, { look: [-1, 0], lid: 0.3 }), { dur: 10 }),
          tk(TAKE - 4, xp(X.eyebrow, { look: [0.9, -0.7], mouth: "flat" })),
        ]}
        arms={f >= HAND ? { ...reachFront(dp, taken ? hand2 : hand), backElbow: [-46, -282], backHand: [-56, -198] } : { frontElbow: [120, -290], frontHand: [150 + 9 * scrib, -330 + 7 * scrib], backElbow: [70, -300], backHand: [150, -330] }}
        backProp={f < HAND ? <Notebook a={-6} /> : undefined}
        frontProp={taken ? <g transform="translate(-10 120) scale(0.9)"><Hat kind="bowler" /></g> : undefined} propOver
        moves={[nod({ at: AFTER + 4, len: 10 })]}
      />
      {/* the latch, over his fingers */}
      {f >= REST - 4 && f < TAKE + 2 ? <g transform={`translate(0 ${squeeze})`}><rect x={348} y={718} width={78} height={20} rx={6} fill="#3A3634" stroke={INK} strokeWidth={3} /><circle cx={360} cy={728} r={8} fill="#6A6660" /></g> : null}
    </Shot>
  );
};

/** Peruggia alone at the table: pouring, eyes never leaving them, and never stopping. */
const Pour: React.FC = () => {
  const f = useFilmFrame();
  const p = { x: 1240, y: 1230, s: 1.66, f: -1 as const, c: PERUGGIA };
  const jig = 2.4 * noise(f, 5, 8);
  const tilt = 24 + 4 * ramp(f, CUT_P, CUT_P + 10) + 0.6 * jig;
  const px = 1010 + jig * 0.8;
  const py = 610 + jig;
  const [sx, sy] = spoutOf(px, py, tilt, 0.95);
  const cupX = sx - 6;
  const fill = clamp01((f - CUT_P) / 26);
  const over = ramp(f, lineOn(P41) + 22, lineOff(P41) + 2, "linear");
  const rat = f > lineOn(P41) ? 3 * Math.sin(f * 2.3) : 1.2 * Math.sin(f * 2.1);
  return (
    <Shot
      from={CUT_P}
      to={AFTER - 2}
      set={<Cam cx={1180} cy={520} zoom={1.3}><PeruggiaRoom light="day" table={false} bed={false} smallDoor /></Cam>}
      cam={[cut(CUT_P, [1040, 600, 1.28]), push(CUT_P + 1, AFTER - CUT_P, [1060, 590, 1.4])]}
      fg={
        <g>
          <FgTable x={420} y={850} w={1180} h={400} />
          {/* the cup, filling; then over the brim, then across the table */}
          <path d={`M ${cupX - 40} 852 Q ${cupX - 60 - 210 * over} 850 ${cupX - 80 - 260 * over} 862 L ${cupX + 60 + 200 * over} 862 Q ${cupX + 80 + 150 * over} 850 ${cupX + 40} 852 Z`} fill="#5E3317" opacity={over > 0.02 ? 1 : 0} />
          <g transform={`translate(${cupX + rat} 846)`}>
            <ellipse cx={0} cy={2} rx={92} ry={14} {...inked("#F4F1EA", 4)} />
            <path d="M -56 -86 L 56 -86 L 46 -6 Q 0 6 -46 -6 Z" {...inked("#F4F1EA", 5)} />
            <ellipse cx={0} cy={-86} rx={56} ry={11} fill={fill > 0.9 ? "#5E3317" : "#E4DED0"} stroke={INK} strokeWidth={4} />
            <path d="M 56 -66 q 34 6 24 32 q -6 14 -28 12" {...st(8)} />
            {over > 0 ? <path d={`M -54 -84 L -50 ${-84 + 84 * Math.min(1, over * 3)} M 40 -80 L 36 ${-80 + 78 * Math.min(1, over * 2.4)} M 4 -76 L 4 ${-76 + 76 * Math.min(1, over * 2)}`} {...st(10, "#5E3317")} /> : null}
            <path d={`M -112 -40 l ${-14 - rat} -6 M 108 -30 l ${14 + rat} -6`} {...st(5)} opacity={0.7} />
          </g>
          <path d={`M ${sx} ${sy} Q ${sx - 8} ${sy + 30} ${cupX} ${762}`} {...st(16)} />
          <path d={`M ${sx} ${sy} Q ${sx - 8} ${sy + 30} ${cupX} ${762}`} {...st(10, "#5E3317")} />
          <EnamelPot x={px} y={py} tilt={tilt} s={0.95} />
          <circle cx={px - 8} cy={py + 4} r={36} {...inked(PERUGGIA.look.skin, 5)} />
        </g>
      }
    >
      <Performer
        {...p} speaker="peruggia" seed="pour" stance="stand" idle={0.4} accents={0.5}
        e={[
          ek(NEV, xp(X.unblinking, { look: [1, -0.1], mouth: "flat", lid: 0.12, sweat: true })),
          tk(lineOn(P41) - 4, xp(X.polite, { look: [1, -0.15], lid: 0.25, sweat: true, brows: [[0.5, 0.3], [0.5, 0.3]] })),
          ek(lineOff(P41), xp(X.unblinking, { look: [1, -0.1], mouth: "flat", lid: 0.05, sweat: true })),
        ]}
        arms={{ ...reachFront(p, [px - 4, py + 4]), backElbow: [70, -260], backHand: [130, -240] }}
        moves={[sweatDrop({ at: lineOn(P41) + 12, len: 26 })]}
      />
    </Shot>
  );
};

// ---------- row 42: the long exhale ----------
const Exhale: React.FC = () => {
  const f = useFilmFrame();
  const slide = ramp(f, GONE + 12, GONE + 38, "in");
  const puff = clamp01((f - GONE - 14) / 26);
  return (
    <Shot
      from={GONE}
      to={R43}
      set={<Cam cx={500} cy={650} zoom={1.85}><PeruggiaRoom light="day" table={false} bed={false} smallDoor /></Cam>}
      cam={[cut(GONE, [960, 500, 1.06]), push(GONE + 6, R43 - GONE, [960, 620, 1.16])]}
    >
      <Performer
        c={PERUGGIA} x={960} y={1400 + 190 * slide} s={2.1} f={1} seed="exh" idle={0} blinks={false}
        e={[
          ek(NEV, xp(X.unblinking, { look: [-0.9, 0], mouth: "grimace", sweat: true, brows: [[0.6, 0.1], [0.6, 0.1]] })),
          ek(GONE + 10, xp(X.tired, { lid: 0.8, mouth: "o", look: [0.2, 0.4], sweat: true }), { dur: 14 }),
          ek(GONE + 34, xp(X.tired, { lid: 0.7, mouth: "wavy", look: [0.2, 0.5], sweat: true }), { dur: 8 }),
        ]}
        arms={[{ at: NEV, a: { frontElbow: [120, -330], frontHand: [160, -300], backElbow: [-110, -330], backHand: [-150, -300] } }, { at: GONE + 14, a: { frontElbow: [80, -260], frontHand: [110, -170], backElbow: [-70, -260], backHand: [-100, -170] }, dur: 22, ease: "smooth" }]}
        squash={1 - 0.1 * slide} sink={20 * slide}
      />
      {f > GONE + 14 ? [0, 1, 2].map((i) => <circle key={i} cx={1090 + (60 + i * 50) * puff} cy={lerp(520, 640, slide) + 20 * i - 60 * puff} r={(18 + i * 9) * Math.sin(puff * Math.PI)} {...inked("#F4F1EA", 4)} opacity={0.9 - 0.6 * puff} />) : null}
    </Shot>
  );
};

// ---------- row 43: the letter ----------
const P43 = "r043_peruggia";
const FORT = wd(P43, "fortune") - 3;
const SHOTW = wd(P43, "shot") - 3;
const COINS: [number, number][] = [[-150, 90], [-50, 90], [50, 90], [150, 90], [-100, 48], [0, 48], [100, 48], [-50, 6], [50, 6], [0, -36]];
const Letter43: React.FC = () => {
  const f = useFilmFrame();
  const wr = f < lineOff(P43) - 10 ? Math.sin(f * 0.75) : 0;
  const line = ((f - R43) % 60) / 60;
  const fl = 1 + 0.08 * noise(f, 2, 4);
  const big = ramp(f, SHOTW, SHOTW + 5, "in");
  return (
    <Shot
      from={R43}
      to={R44}
      set={<g><Cam cx={1100} cy={520} zoom={1.3}><PeruggiaRoom light="candle" view="night" table={false} /></Cam></g>}
      cam={[cut(R43, [960, 540, 1.0]), push(R43 + 2, lineOn(P43) - R43, [820, 520, 1.26]), push(lineOn(P43) - 2, 130, [860, 530, 1.18])]}
      camFx={[shake(SHOTW + 5, 12, 8)]}
      fg={
        <g>
          <FgTable x={640} y={760} w={1240} h={400} />
          <g transform="translate(900 758) skewX(-24)"><rect x={-120} y={-36} width={270} height={38} {...inked("#F6F0DE", 5)} /></g>
          <g transform={`translate(1180 772) scale(1 ${1})`}><g transform={`translate(0 0) scale(${fl} 1)`}><Candle1911 x={0} y={0} s={1.15} /></g></g>
          <ClothedLisa cx={1500} cy={686} w={440} fore={0.46} reveal={0} />
        </g>
      }
      overlay={
        <g>
          <Pop at={R43 + 14} x={1700} y={170}><DaysMissing n={123} x={-125} y={-70} /></Pop>
          {/* his fortune, coin by coin, then in one shot */}
          <Pop at={FORT - 10} x={1390} y={400}>
            {[[-330, 120, 18], [-280, 92, 26]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} {...inked("#FFFFFF", 5)} />)}
            <ellipse rx={270} ry={180} {...inked("#FFFFFF", 6)} />
            <g transform={`translate(0 ${6 * big * Math.sin(f * 1.4) * (f < SHOTW + 14 ? 1 : 0)})`}>
              {COINS.map(([x, y], i) => {
                const at = FORT - 6 + i * 4;
                const t = clamp01((f - at) / 7);
                if (t <= 0) return null;
                return <g key={i} transform={`translate(${x * (1 + 0.5 * big)} ${lerp(-260, y, EASE.in(t)) + 60 * big})`} opacity={t < 0.05 ? 0 : 1}><ellipse rx={50} ry={19} cy={12} {...inked("#B98A1E", 4)} /><ellipse rx={50} ry={19} {...inked("#F2C94C", 4)} /></g>;
              })}
            </g>
            {f >= SHOTW ? (
              <g transform={`translate(0 ${lerp(-420, 4, big)}) scale(${1 + 0.06 * Math.sin(f * 0.3)})`}>
                <circle r={124} {...inked("#F2C94C", 7)} /><circle r={98} {...st(6, "#B98A1E")} />
                <clipPath id="a2coin"><circle r={94} /></clipPath><g clipPath="url(#a2coin)"><MonaLisa cx={0} cy={136} w={320} frame="none" look={[-0.6, 0]} /><rect x={-100} y={-100} width={200} height={200} fill="#F2C94C" opacity={0.45} /></g>
                <circle r={94} {...st(5, "#8A6414")} />
              </g>
            ) : null}
          </Pop>
        </g>
      }
    >
      <Chair x={420} y={820} s={1.1} />
      <Performer
        c={PERUGGIA} x={480} y={1130} s={1.68} f={1} stance="sit" seed="let"
        e={[
          ek(NEV, xp(X.focused, { look: [0.8, 0.9], lid: 0.4, mouth: "tiny" })),
          tk(lineOn(P43) - 4, xp(X.dreamy, { lid: 0.5, look: [0.6, -0.4], mouth: "smile" })),
          tk(FORT, xp(X.wonder, { look: [0.9, -0.5], sparkle: 1, mouth: "smile" })),
          tk(SHOTW + 4, xp(X.dreamy, { mouth: "beam" })),
        ]}
        arms={{ frontElbow: [150, -270], frontHand: [214 + 46 * line + 7 * wr, -286 + 5 * wr], backElbow: [100, -280], backHand: [190, -290] }}
        frontProp={<Pen a={18 + 6 * wr} />}
        moves={[punchlineHold({ at: SHOTW + 8, len: R44 - SHOTW - 8 })]}
      />
    </Shot>
  );
};

// ---------- row 44: MIDPOINT ----------
// r044_narrator_a has no word times past its first second; these are the measured phrase starts (loudness of the wav).
const A44 = lineOn("r044_narrator_a"); // "That's when it hit him."
const WANTED = A44 + 61; // "He had the most wanted object on Earth."
const HANG = A44 + 156; // "He couldn't hang it."
const SELL = A44 + 199; // "He couldn't sell it."
const TELL = A44 + 244; // "He couldn't even tell the neighbours."
const CURATOR = wd("r044_narrator_a", "curator") - 6; // "The curator had been right."
const B44 = "r044_narrator_b";
const TABLECLOTH = wd(B44, "tablecloth");
const INSIDE = lineOn(B44) - 4;

const Realise: React.FC = () => {
  const f = useFilmFrame();
  const open = ramp(f, WANTED + 2, WANTED + 14, "pop");
  return (
    <Shot
      from={R44}
      to={HANG - 8}
      set={<Cam cx={1100} cy={520} zoom={1.3}><PeruggiaRoom light="candle" view="night" table={false} /></Cam>}
      cam={[cut(R44, [760, 500, 1.22]), push(R44 + 2, WANTED - R44 - 10, [640, 450, 1.5]), push(WANTED - 6, 22, [1060, 560, 1.14], "smooth"), push(WANTED + 18, 70, [1140, 580, 1.26])]}
      fg={<g><FgTable x={640} y={760} w={1240} h={400} /><Candle1911 x={960} y={772} s={1.05} /><ClothedLisa cx={1400} cy={682} w={520} fore={0.54} reveal={0.44 * open} look={[lerp(-1, 0, ramp(f, WANTED + 50, WANTED + 62)), lerp(0, 0.1, open)]} lids={0.3} /></g>}
    >
      <Chair x={420} y={820} s={1.1} />
      <Performer
        c={PERUGGIA} x={500} y={1130} s={1.68} f={1} stance="sit" seed="real"
        e={[
          ek(NEV, xp(X.dreamy, { mouth: "beam" })),
          tk(A44 + 8, xp(X.neutral, { look: [0.4, 0.2], mouth: "smile", lid: 0.2 })),
          tk(A44 + 26, xp(X.blank, { look: [0, 0], mouth: "flat" })), // it hits him
          ek(WANTED - 4, xp(X.sinking, { look: [1, 0.4], sweat: true })),
          tk(WANTED + 52, xp(X.sinking, { look: [1, 0.3], mouth: "wavy" })),
        ]}
        arms={[{ at: NEV, a: { frontElbow: [150, -270], frontHand: [230, -290], backElbow: [100, -280], backHand: [190, -290] } }, { at: WANTED - 2, a: { frontElbow: [160, -290], frontHand: [262, -300], backElbow: [100, -280], backHand: [190, -290] }, dur: 10 }]}
        moves={[freeze({ at: A44 + 26, len: 24, intensity: 0.7 }), sweatDrop({ at: WANTED + 10, len: 30 }), sweatDrop({ at: WANTED + 56, len: 24 })]}
      />
    </Shot>
  );
};
/** Three things he can't do, one beat each: hang / sell / tell. */
const PEEP = HANG + 18;
const COP = SELL + 4;
const CLAMP = TELL + 32;
const Cant: React.FC = () => {
  const f = useFilmFrame();
  const up = ramp(f, HANG - 4, HANG + 8, "pop");
  const hide = ramp(f, PEEP + 4, PEEP + 9, "pop") * (1 - ramp(f, SELL - 8, SELL, "smooth")) + ramp(f, COP + 14, COP + 19, "pop") * (f >= SELL ? 1 : 0);
  const pxx = lerp(985, 1545, hide);
  const pyy = lerp(760, 440, up) + 250 * hide;
  const winOn = f >= PEEP && f < SELL - 6;
  const cop = clamp01((f - COP) / 34);
  const painting = f < TELL - 2 ? (
        <g transform={`translate(${pxx} ${pyy}) rotate(${-4 + 10 * hide})`}>
          <MonaLisa cx={0} cy={0} w={250} frame="none" look={[hide > 0.5 ? 1 : lerp(0.4, -0.5, ramp(f, SELL, SELL + 10)), 0]} lids={0.3} />
          {f >= SELL - 2 && f < TELL - 2 ? <Pop at={SELL - 2} x={-190} y={110} rot={-10} out={COP + 12}><rect x={-20} y={-44} width={220} height={84} rx={8} {...inked("#F3EAD3", 5)} /><circle cx={0} cy={0} r={9} {...inked("#FFFFFF", 3)} /><text x={96} y={16} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={42} fill="#9A2E2A">À VENDRE</text></Pop> : null}
        </g>
  ) : null;
  return (
    <Shot
      from={HANG - 8}
      to={CURATOR}
      set={
        <g>
          <Cam cx={1030} cy={480} zoom={1.3}><PeruggiaRoom light="candle" view="night" table={false} bed={false} /></Cam>
          {/* the window: a neighbour, then the law */}
          <clipPath id="a2cw"><rect x={531} y={137} width={390} height={494} /></clipPath>
          <g clipPath="url(#a2cw)">
            <g transform={`translate(0 ${winOn ? lerp(340, 0, EASE.pop(clamp01((f - PEEP) / 6))) : 600})`}>
              <Performer c={LADY} x={720} y={900} s={1.0} f={1} seed="nb" arms={ARMS.down} e={xp(X.eyebrow, { look: [1, 0.1], mouth: "smile" })} />
            </g>
            {f >= COP ? <Performer c={POLICE} x={lerp(400, 1080, cop)} y={960} s={1.05} f={1} seed="nbp" arms={ARMS.down} e={[ek(NEV, xp(X.stern, { look: [1, 0] })), ek(COP + 14, xp(X.stern, { look: [0.6, 0.2], lid: 0.5 }))]} rot={3 * Math.sin(f * 0.5)} /> : null}
          </g>
          <path d="M 726 137 L 726 631 M 531 359 L 921 359" stroke="#E8DCC4" strokeWidth={13} /><rect x={524} y={130} width={404} height={508} fill="none" stroke="#E8DCC4" strokeWidth={16} />
          <path d="M 985 236 L 985 262" stroke="#2A2624" strokeWidth={12} strokeLinecap="round" />
        </g>
      }
      cam={[cut(HANG - 8, [1060, 540, 1.1]), push(HANG - 6, 34, [1020, 520, 1.18]), push(SELL - 4, 40, [1010, 520, 1.16]), push(TELL - 6, 12, [1258, 500, 1.36], "smooth"), push(TELL + 10, CLAMP - TELL - 10, [1300, 500, 1.44])]}
      camFx={[punchIn(CLAMP + 2, 1.14, [1330, 480])]}
    >
      {hide > 0.35 ? painting : null}
      <Performer
        c={PERUGGIA} x={1340} y={1240} s={1.75} seed="cant"
        f={[[NEV, -1], [TELL - 2, 1], [CLAMP + 10, -1]]}
        e={[
          ek(NEV, xp(X.admire, { look: [0.9, -0.5] })),
          tk(PEEP + 2, xp(X.casual, { look: [1, -0.1], mouth: "forced" })),
          tk(SELL - 4, xp(X.smug, { look: [0.6, 0.2] })),
          tk(COP + 12, xp(X.casual, { look: [1, -0.1], mouth: "forced" })),
          tk(TELL + 4, xp(X.wonder, { look: [1, 0], mouth: "cheer", sparkle: 1 })),
          tk(CLAMP, xp(X.shocked, { look: [0.8, 0], mouth: "tiny" })),
          ek(CLAMP + 14, xp(X.deflated, { look: [0, 0.2] })),
        ]}
        arms={f < TELL - 4 ? hide > 0.4 ? ARMS.behindBack : { ...reachFront({ x: 1340, y: 1240, s: 1.75, f: -1, c: PERUGGIA }, [Math.max(pxx + 125, 1060), Math.min(pyy + 90, 900)]), backElbow: [70, -270], backHand: [130, -250 - 60 * up] } : [
          { at: NEV, a: { frontElbow: [110, -280], frontHand: [150, -330], backElbow: [60, -280], backHand: [120, -310] } },
          { at: TELL + 4, a: { frontElbow: [150, -360], frontHand: [200, -450], backElbow: [60, -330], backHand: [150, -430] }, dur: 7, ease: "pop" },
          { at: CLAMP, a: { frontElbow: [130, -320], frontHand: [72, -418], backElbow: [110, -330], backHand: [46, -410] }, dur: 3 },
          { at: CLAMP + 16, a: ARMS.down, dur: 12 },
        ]}
        moves={[sweatDrop({ at: PEEP + 6, len: 16 }), sweatDrop({ at: COP + 14, len: 18 }), punchlineHold({ at: CLAMP + 3, len: 24 })]}
        propOver
      />
      {hide > 0.35 ? null : painting}
      <Burst at={CLAMP + 1} x={1440} y={500} r={130} n={8} />
    </Shot>
  );
};
/** The slow pull back: one man, one painting, one window; her face on every wall. */
const WIN = { x: 600, y: 190, w: 720, h: 600 };
const PullBack: React.FC = () => {
  const f = useFilmFrame();
  const z = ramp(f, CURATOR + 4, INSIDE - 2, "soft");
  return (
    <Shot
      from={CURATOR}
      to={INSIDE}
      set={
        <RoomExterior win={WIN}>
          <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="#9AA486" />
          <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="#FFB85A" opacity={0.28 + 0.03 * noise(f, 2, 3)} />
          <rect x={WIN.x} y={WIN.y + 470} width={WIN.w} height={130} fill="#8E6440" />
          <MonaLisa cx={WIN.x + 520} cy={WIN.y + 330} w={150} frame="none" look={[-0.8, 0.3]} />
          <Performer c={PERUGGIA} x={WIN.x + 240} y={WIN.y + 820} s={1.15} f={1} stance="sit" seed="pb"
            e={[ek(NEV, xp(X.deflated, { look: [1, -0.1] })), ek(CURATOR + 26, xp(X.deflated, { look: [0.9, -0.6], lid: 0.4 })), ek(CURATOR + 44, xp(X.tired, { lid: 0.85 }))]}
            arms={{ frontElbow: [150, -300], frontHand: [110, -420], backElbow: [80, -290], backHand: [170, -310] }} />
          <rect x={WIN.x} y={WIN.y + 520} width={WIN.w} height={30} fill="#7A5236" stroke={INK} strokeWidth={4} />
        </RoomExterior>
      }
      cam={[cut(CURATOR, [961, 470, 2.0]), { at: CURATOR + 4, view: [960, 540, 1], dur: INSIDE - CURATOR - 12, ease: "soft" }]}
    >
      {/* one more leaflet blows in and slaps onto the wall beside him */}
      <WithF>{(f) => {
        const t = clamp01((f - CURATOR - 24) / 24);
        if (t <= 0) return null;
        return <g transform={`translate(${lerp(2000, 1390, EASE.out(t))} ${lerp(80, 300, t) + 40 * Math.sin(t * 8) * (1 - t)}) rotate(${lerp(70, -5, t)})`}><rect x={0} y={0} width={130} height={176} fill="#EFE6CC" stroke="#3A2E26" strokeWidth={3} /><MonaLisa cx={65} cy={84} w={70} frame="none" sepia look={[-0.6, 0]} /><text x={65} y={164} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={18} fill="#3A2E26">RÉCOMPENSE</text></g>;
      }}</WithF>
      <g opacity={z} />
    </Shot>
  );
};
/** The most wanted object on Earth, under a bowl of soup. */
const Tablecloth: React.FC = () => {
  const f = useFilmFrame();
  const VEERY = wd(B44, "veeery");
  const lay = ramp(f, INSIDE + 6, VEERY - 6, "smooth");
  const bowl = ramp(f, TABLECLOTH - 10, TABLECLOTH + 4, "in");
  const bx = lerp(640, 1150, ramp(f, TABLECLOTH - 22, TABLECLOTH - 2, "smooth"));
  const by = lerp(590, 772, bowl);
  const sip = ramp(f, TABLECLOTH + 40, TABLECLOTH + 52, "smooth");
  const clunk = f >= TABLECLOTH + 4 ? 8 * Math.exp(-(f - TABLECLOTH - 4) / 4) : 0;
  const peek = ramp(f, TABLECLOTH + 24, TABLECLOTH + 32, "pop");
  const p = { x: 520, y: 1130, s: 1.72, f: 1 as const, c: PERUGGIA };
  const held = f < TABLECLOTH + 4;
  const hand: Pt = held ? [Math.min(bx - 20, 900), by - 20] : [lerp(900, 800, ramp(f, TABLECLOTH + 6, TABLECLOTH + 16)), lerp(690, 700, 1)];
  return (
    <Shot
      from={INSIDE}
      to={END}
      set={<Cam cx={1100} cy={520} zoom={1.3}><PeruggiaRoom light="candle" view="night" table={false} /></Cam>}
      cam={[cut(INSIDE, [960, 540, 1]), push(INSIDE + 2, TABLECLOTH - INSIDE - 12, [960, 560, 1.1]), push(TABLECLOTH + 8, 26, [860, 540, 1.24], "smooth"), push(TABLECLOTH + 36, END - TABLECLOTH - 36, [840, 530, 1.34])]}
      camFx={[shake(TABLECLOTH + 4, 8, 6)]}
      fg={
        <g>
          <FgTable x={640} y={760} w={1260} h={400} />
          <g transform={`translate(0 ${-clunk})`}>
            <ClothedLisa cx={1250} cy={722} w={lerp(520, 640, lay)} fore={lerp(0.54, 0.34, lay)} reveal={lerp(0.44, 0.0, lay) + 0.37 * peek} look={[lerp(-1, -0.9, peek), -0.2]} lids={lerp(0.2, 0.75, peek)} />
            {f >= TABLECLOTH - 22 ? <SoupBowl x={bx} y={by} s={1.15} /> : null}
          </g>
          {held && f >= TABLECLOTH - 22 ? <circle cx={bx - 96} cy={by - 14} r={30} {...inked(PERUGGIA.look.skin, 5)} /> : null}
          <Candle1911 x={1660} y={774} s={1.05} />
        </g>
      }
    >
      <Chair x={420} y={820} s={1.1} />
      <Performer
        {...p} stance="sit" seed="tc"
        e={[
          ek(NEV, xp(X.deflated, { look: [1, 0.2] })),
          ek(INSIDE + 8, xp(X.hurt, { look: [1, 0.3], blush: false })),
          ek(TABLECLOTH - 24, xp(X.bored, { look: [0.9, 0.5] })),
          ek(TABLECLOTH + 8, xp(X.bored, { look: [0, 0.05], lid: 0.45, tilt: 0 }), { dur: 10 }), // the look to us
          ek(TABLECLOTH + 44, xp(X.bored, { look: [0, 0.05], lid: 0.5, mouth: "o" }), { dur: 5 }),
          ek(TABLECLOTH + 58, xp(X.bored, { look: [0, 0.05], lid: 0.55, mouth: "wavy" })),
        ]}
        arms={f < TABLECLOTH - 24 || held ? { ...reachFront(p, f < TABLECLOTH - 24 ? [lerp(1000, 960, lay), lerp(620, 690, lay)] : hand, 1, "sit"), backElbow: [90, -280], backHand: [180, -290] } : { frontElbow: [140, lerp(-280, -320, sip)], frontHand: [lerp(210, 120, sip), lerp(-300, -430, sip)], backElbow: [90, -280], backHand: [180, -290] }}
        frontProp={f > TABLECLOTH + 30 ? <Spoon a={lerp(160, 198, sip)} soup={sip < 0.95} /> : undefined}
        moves={[punchlineHold({ at: TABLECLOTH + 12, len: 30 })]}
      />
    </Shot>
  );
};

export const Rows40_44: React.FC = () => (
  <>
    <Knock /><Questions /><Pour /><Exhale /><Letter43 /><Realise /><Cant /><PullBack /><Tablecloth />
  </>
);

export const SFX40: SfxCue[] = [
  { at: BACK40 + 1, file: "episodes/002/sfx/mug_knock.wav", gain: 0.55 },
  { at: LIST, file: "episodes/003/sfx/paper_slide.wav", gain: 0.35 },
  { at: FOUND, file: "episodes/004/sfx/tap_tap.wav", gain: 0.4 },
  { at: CUT_P, file: "episodes/006/sfx/can_pour.wav", gain: 0.2, len: AFTER - CUT_P - 2 },
  { at: AFTER, file: "episodes/005/sfx/scritch.wav", gain: 0.25 },
  { at: REST + 8, file: "sfx/v2_squeak.wav", gain: 0.12 },
  { at: GONE, file: "episodes/002/sfx/door_creak_click.wav", gain: 0.45 },
  { at: GONE + 14, file: "episodes/006/sfx/pfft.wav", gain: 0.25 },
  { at: R43 + 4, file: "episodes/005/sfx/scritch.wav", gain: 0.2 },
  { at: R43 + 60, file: "episodes/005/sfx/scritch.wav", gain: 0.2 },
  { at: FORT, file: "episodes/003/sfx/tag_jingle.wav", gain: 0.25 },
  { at: SHOTW + 5, file: "sfx/v2_clang.wav", gain: 0.25 },
  { at: WANTED + 2, file: "episodes/003/sfx/paper_flap.wav", gain: 0.3 },
  { at: PEEP, file: "sfx/pop.wav", gain: 0.35 },
  { at: PEEP + 5, file: "sfx/whoosh.wav", gain: 0.3 },
  { at: COP + 15, file: "sfx/whoosh.wav", gain: 0.3 },
  { at: CLAMP + 1, file: "sfx/v2_slap.wav", gain: 0.3 },
  { at: CURATOR + 47, file: "episodes/003/sfx/poster_slap.wav", gain: 0.25 },
  { at: TABLECLOTH + 4, file: "episodes/003/sfx/bowl_clunk.wav", gain: 0.5 },
  { at: TABLECLOTH + 50, file: "episodes/004/sfx/slurp.wav", gain: 0.35 },
];
void R42; void lineOff; void DETECTIVE_B; void LADY;
