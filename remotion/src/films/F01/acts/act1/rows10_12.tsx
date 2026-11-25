// Rows 10-12: the building site (measure, salted wine, the worst idea, the fizz), the kerb, the glass cases.
import React from "react";
import { Head, INK, inked } from "../../../../sketch/kit";
import { bump, clamp01, cut, EASE, freeze, headTilt, impact, lerp, nod, noise, punchIn, punchlineHold, push, ramp, shake, wobble } from "../../../../rigs/moves";
import { Cam } from "../../../../sets/f01/common";
import { ParisStreet } from "../../../../sets/f01/ParisStreet";
import { Canvas } from "../../../../sets/f01/Paintings";
import { SalonCarre } from "../../../../sets/f01/SalonCarre";
import { Stache } from "../../cast/costume";
import { ARMS, X, xp } from "../../cast/Person";
import { COWORKER_A, COWORKER_B, PERUGGIA, SMOCKMAN } from "../../cast/cast";
import { Brush, Paintbucket, Postcards, WineGlass } from "../../props";
import { lineOff, lineOn, rowFrom, rowTo, useFilmFrame } from "../../anim/clock";
import { reachBack, reachFront } from "../../anim/ik";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import { Bulb, Burst, Card, gulp, jolt, laughShake, pop, Pop, st, W } from "./parts";

const R10 = rowFrom("10");
const R11 = rowFrom("11");
const R12 = rowFrom("12");
const R13 = rowFrom("13");
const N10 = "r010_narrator";
const N10B = "r010_narrator_b";
const CW = "r010_coworker";

// ---------- row 10 ----------
export const T10 = {
  name: W(N10, "peruggia"),
  five: W(N10, "five"),
  salt: W(N10, "paris") - 14,
  idea: W(N10B, "idea"),
  cuFace: W(N10B, "owner") - 4,
  fizzle: lineOff(N10B) - 10,
  oi: lineOn(CW) - 7,
  drink: lineOff(CW) + 2,
};
const FIZZ = T10.drink + 6;
const SPRUNG = FIZZ + 7;

const Ladder: React.FC = () => {
  const [x0, y0, x1, y1] = [560, 1180, 760, -40];
  return (
    <g>
      {[-40, 40].map((o) => <g key={o}><path d={`M ${x0 + o} ${y0} L ${x1 + o} ${y1}`} {...st(16)} /><path d={`M ${x0 + o} ${y0} L ${x1 + o} ${y1}`} {...st(8, "#B08A5A")} /></g>)}
      {Array.from({ length: 9 }).map((_, i) => {
        const t = (i + 0.5) / 9;
        const x = x0 + (x1 - x0) * t;
        const y = y0 + (y1 - y0) * t;
        return <path key={i} d={`M ${x - 40} ${y} L ${x + 40} ${y}`} {...st(9, "#9A7650")} />;
      })}
    </g>
  );
};

/** The painted patch (sage green) grows with his strokes. */
const Patch: React.FC<{ f: number }> = ({ f }) => {
  const rows = [230, 310, 390, 470, 550];
  return (
    <g>
      {rows.map((y, i) => {
        const t = clamp01((f - (R10 - 60) - i * 46) / 46);
        if (t <= 0) return null;
        const L = i % 2 ? 1030 : 800;
        const Rr = i % 2 ? 800 : 1030;
        return <path key={y} d={`M ${L} ${y} L ${lerp(L, Rr, t)} ${y + 6}`} stroke="#AFC6B0" strokeWidth={92} strokeLinecap="round" />;
      })}
    </g>
  );
};

const PainterUp: React.FC = () => {
  const f = useFilmFrame();
  const p = { x: 640, y: 960, s: 1.5, f: 1 as const, c: PERUGGIA };
  // brush hand follows the current stroke
  const u = (f - (R10 - 60)) / 46;
  const i = Math.max(0, Math.min(4, Math.floor(u)));
  const t = clamp01(u - i);
  const wide = i % 2 ? lerp(890, 790, t) : lerp(790, 890, t);
  const hand: [number, number] = [wide, 370 + i * 36 + 8 * Math.sin(f * 0.5)];
  return (
    <Performer
      c={PERUGGIA} x={p.x} y={p.y} s={p.s} f={1} seed="per10"
      e={[
        { at: -1e9, e: xp(X.smile, { look: [1, -0.1], mouth: "tiny" }) },
        { at: T10.name - 4, e: xp(X.proud, { look: [0, 0.05], lid: 0.25, mouth: "smirk" }), take: true }, // "Vincenzo Peruggia": to us
        { at: T10.five - 4, e: xp(X.offended, { look: [0.1, -1], lid: 0.2, mouth: "flat", tilt: 4 }), take: true }, // the tape measure over his head
        { at: T10.five + 24, e: xp(X.bored, { look: [0, 0], lid: 0.5 }) },
      ]}
      arms={{ ...reachFront(p, hand), backElbow: [-60, -330], backHand: [-70, -420] }}
      frontProp={<Brush a={-14 + 10 * Math.sin(f * 0.45)} paint="#AFC6B0" />}
      propOver
      moves={[nod({ at: T10.name + 4, len: 12 }), headTilt({ at: T10.five + 6, deg: -5, len: 20 })]}
    />
  );
};

const Measure: React.FC = () => {
  const f = useFilmFrame();
  const t = ramp(f, T10.five - 4, T10.five + 8, "settle");
  if (t < 0.01) return null;
  const yTop = lerp(960, 188, t);
  return (
    <g>
      <path d={`M 452 960 L 452 ${yTop}`} {...st(20)} /><path d={`M 452 960 L 452 ${yTop}`} {...st(12, "#F2D27A")} />
      {Array.from({ length: 14 }).map((_, i) => { const y = 930 - i * 54; return y > yTop ? <path key={i} d={`M 446 ${y} l ${i % 2 ? 8 : 14} 0`} {...st(4)} /> : null; })}
      <path d={`M 440 ${yTop} L ${lerp(440, 760, t)} ${yTop}`} {...st(14)} /><path d={`M 440 ${yTop} L ${lerp(440, 760, t)} ${yTop}`} {...st(7, "#F2D27A")} />
      <Pop f={f} at={T10.five + 6} x={318} y={250} rot={-4}><Card text="5 ft 3" size={60} color="#9A2E2A" /></Pop>
    </g>
  );
};

const Shaker: React.FC<{ letter: string; dark?: boolean }> = ({ letter, dark }) => (
  <g>
    <rect x={-20} y={-12} width={40} height={64} rx={8} {...inked("#F4F1EA", 4)} />
    <path d="M -20 46 Q 0 74 20 46 Z" {...inked("#9AA0A8", 4)} />
    <text x={0} y={34} textAnchor="middle" fontSize={30} fontWeight={900} fontFamily="serif" fill={dark ? "#3A2E26" : "#9A2E2A"}>{letter}</text>
  </g>
);

const GLASS: [number, number] = [1404, 812];
/** Co-workers below: they season his wine. */
const Seasoning: React.FC = () => {
  const f = useFilmFrame();
  const A = { x: 1290, y: 1260, s: 1.45, f: -1 as const, c: COWORKER_A };
  const B = { x: 1690, y: 1300, s: 1.45, f: -1 as const, c: COWORKER_B };
  const on = ramp(f, T10.salt, T10.salt + 8);
  const sh = on * Math.sin(f * 1.15);
  const sA: [number, number] = [GLASS[0] - 46, 560 + 16 * sh];
  const sB: [number, number] = [GLASS[0] + 44, 560 - 16 * sh];
  return (
    <g>
      <Performer c={COWORKER_A} x={A.x} y={A.y} s={A.s} f={[[-1e9, 1]]} seed="cwA" to={T10.oi}
        e={[
          { at: -1e9, e: xp(X.smug, { look: [0.9, 0.5], mouth: "smirk" }) },
          { at: T10.salt + 34, e: xp(X.chuckle, { look: [0, 0] }) },
        ]}
        arms={{ ...reachFront({ ...A, f: 1 }, sA, -1), ...reachBack({ ...A, f: 1 }, [GLASS[0] - 10, GLASS[1] + 40]) }}
        frontProp={<g transform={`rotate(${18 + 8 * sh})`}><Shaker letter="P" dark /></g>} propOver
        moves={[laughShake({ at: T10.salt + 30, len: 60, intensity: 0.8 })]}
      />
      <Performer c={COWORKER_B} x={B.x} y={B.y} s={B.s} f={-1} seed="cwB"
        e={[
          { at: -1e9, e: xp(X.smug, { look: [0.9, 0.4], mouth: "smirk" }) },
          { at: T10.salt + 30, e: xp(X.chuckle, {}) },
          { at: T10.oi, e: xp(X.smug, { look: [1, -0.8], mouth: "grin" }) },
        ]}
        arms={[
          { at: -1e9, a: { ...ARMS.down, ...reachFront(B, sB, -1) } },
          { at: T10.oi + 2, a: ARMS.armsFolded },
        ]}
        frontProp={f < T10.oi + 2 ? <g transform={`rotate(${-18 + 8 * sh})`}><Shaker letter="S" /></g> : undefined} propOver
        moves={[laughShake({ at: T10.salt + 28, len: 60, intensity: 0.8 }), laughShake({ at: lineOff(CW) - 6, len: 40, intensity: 0.7 })]}
      />
      {/* the glass between them, and what goes in it */}
      {f < T10.oi ? (
        <g>
          <g transform={`translate(${GLASS[0]} ${GLASS[1]}) scale(1.6)`}><WineGlass /></g>
          {on > 0.5 ? Array.from({ length: 16 }).map((_, i) => {
            const t = ((f + i * 5) % 16) / 16;
            const pep = i % 2;
            return <rect key={i} x={(pep ? -34 : 34) * (1 - t * 0.8) + GLASS[0] + 8 * noise(i * 9, i)} y={632 + t * 90} width={8} height={8} fill={pep ? "#3A2E26" : "#FFFFFF"} stroke={INK} strokeWidth={1.5} transform={`rotate(${i * 40 + f * 6} ${GLASS[0]} ${632 + t * 90})`} opacity={0.95} />;
          }) : null}
          <circle cx={GLASS[0] - 10} cy={GLASS[1] + 4} r={30} {...inked(COWORKER_A.look.skin)} />
        </g>
      ) : null}
    </g>
  );
};

/** "Oi! Macaroni!": he holds the glass up the ladder. */
const Caller: React.FC = () => (
  <Performer c={COWORKER_A} x={1290} y={1260} s={1.45} f={-1} lines={[CW]} seed="cwA2" from={T10.oi}
    e={[
      { at: -1e9, e: xp(X.smug, { look: [0.8, -0.6], mouth: "grin" }) },
      { at: lineOn(CW) - 2, e: xp(X.beam, { lid: 0.2, look: [0.9, -0.8], blush: false, tilt: -12 }), take: true },
      { at: lineOff(CW) - 4, e: xp(X.smug, { look: [0.6, -0.6], mouth: "smirk" }) },
    ]}
    arms={[
      { at: -1e9, a: { ...ARMS.down, frontElbow: [130, -330], frontHand: [190, -370] } },
      { at: T10.oi + 1, a: { ...ARMS.hips, frontElbow: [150, -360], frontHand: [210, -470] }, dur: 8 },
    ]}
    frontProp={<g transform="rotate(8) scale(1.1)"><WineGlass /></g>}
    moves={[jolt({ at: lineOn(CW), intensity: 0.5 }), laughShake({ at: lineOff(CW) - 4, len: 30, intensity: 0.6 })]}
  />
);

/** The dreamer's close-up: the idea arrives, and is not a good one. Then he drinks. */
const DreamAndDrink: React.FC = () => {
  const f = useFilmFrame();
  const drinking = f >= T10.oi;
  const p = { x: 640, y: 960, s: 1.5, f: 1 as const, c: PERUGGIA };
  const lift = ramp(f, T10.drink - 2, T10.drink + 2);
  const sprung = f >= SPRUNG;
  const on = f >= T10.idea && f < T10.fizzle ? 1 : f >= T10.fizzle && f < T10.fizzle + 12 && Math.floor((f - T10.fizzle) / 2) % 2 ? 1 : 0;
  const bk = pop(f, T10.idea - 1);
  const drop = ramp(f, T10.fizzle + 13, T10.fizzle + 24, "in");
  if (!drinking) {
    return (
      <g>
        <Performer c={PERUGGIA} x={p.x} y={p.y} s={p.s} f={1} seed="per10b"
          e={[
            { at: -1e9, e: xp(X.smile, { look: [0.7, -0.5], mouth: "tiny", tilt: -4 }) },
            { at: T10.idea - 8, e: xp(X.confused, { look: [0.3, -1] }), dur: 6 },
            { at: T10.idea, e: xp(X.wonder, { look: [0.2, -1], mouth: "grin" }), take: true },
            { at: T10.fizzle + 2, e: xp(X.confused, { look: [0.2, -1], mouth: "flat" }) },
            { at: T10.fizzle + 16, e: xp(X.proud, { look: [0.4, 0], mouth: "smile", lid: 0.4 }) }, // pleased anyway
          ]}
          arms={{ ...ARMS.down, frontElbow: [130, -330], frontHand: [110, -440], backElbow: [-60, -330], backHand: [-90, -420] }}
          frontProp={<Brush a={-100} paint="#AFC6B0" />}
          moves={[jolt({ at: T10.idea, intensity: 0.6 })]}
        />
        {bk > 0.01 ? (
          <g transform={`translate(640 ${178 + 260 * drop * drop}) rotate(${40 * drop + 4 * wobble(f, T10.idea, 16)}) scale(${0.95 * bk})`} opacity={drop > 0.98 ? 0 : 1}><Bulb on={on} /></g>
        ) : null}
        <Burst f={f} at={T10.idea} x={640} y={100} r={120} n={10} />
        {f >= T10.fizzle + 6 && f < T10.fizzle + 26 ? <g opacity={1 - clamp01((f - T10.fizzle - 14) / 12)}>{[0, 1, 2].map((k) => <circle key={k} cx={690 + k * 24} cy={84 - (f - T10.fizzle) * 2 - k * 18} r={14 - k * 2} fill="#D8D2C6" stroke="#6B5A4C" strokeWidth={3} />)}</g> : null}
      </g>
    );
  }
  return (
    <g>
      <Performer c={sprung ? { ...PERUGGIA, stache: "sprung" } : PERUGGIA} x={p.x} y={p.y} s={p.s} f={1} seed="per10c"
        e={[
          { at: -1e9, e: xp(X.smile, { look: [0.6, 0.2], lid: 0.6, mouth: "smile" }) },
          { at: T10.drink, e: xp(X.smile, { lid: 1, look: [0, 0], mouth: "o", tilt: -14 }), dur: 4 },
          { at: FIZZ, e: xp(X.shocked, { look: [0.1, 0], mouth: "o", sweat: true, tilt: 0 }), take: true, dur: 3 },
        ]}
        arms={[
          { at: -1e9, a: { ...ARMS.down, frontElbow: [150, -330], frontHand: [130, -390], backElbow: [-60, -330], backHand: [-90, -420] } },
          { at: T10.drink - 2, a: { ...ARMS.down, frontElbow: [150, -380], frontHand: [112, -448], backElbow: [-60, -330], backHand: [-90, -420] }, dur: 4 },
          { at: FIZZ, a: { ...ARMS.down, frontElbow: [165, -360], frontHand: [200, -440], backElbow: [-90, -340], backHand: [-150, -440] }, dur: 5 },
        ]}
        frontProp={<g transform={`rotate(${f >= FIZZ ? 12 : -8 - 44 * lift})`}><WineGlass fizz={f >= FIZZ} /></g>}
        backProp={<Brush a={-120} paint="#AFC6B0" />}
        moves={[gulp(T10.drink + 2), jolt({ at: FIZZ + 1, intensity: 0.7 }), impact({ at: SPRUNG }), punchlineHold({ at: SPRUNG + 2, len: 34 })]}
      />
      {sprung ? <Burst f={f} at={SPRUNG} x={700} y={392} r={190} n={12} len={14} /> : null}
      {/* fizz drifting off the glass */}
      {f >= FIZZ ? Array.from({ length: 9 }).map((_, i) => { const t = ((f - FIZZ + i * 4) % 22) / 22; return <circle key={i} cx={890 + 60 * Math.sin(i * 2.1)} cy={330 - 220 * t} r={5 + (i % 3) * 4} fill="#F4F1EA" stroke={INK} strokeWidth={2.5} opacity={1 - t} />; }) : null}
    </g>
  );
};

export const Row10: React.FC = () => {
  const f = useFilmFrame();
  const low = (f >= T10.salt - 10 && f < T10.cuFace) || (f >= T10.oi && f < T10.drink - 2);
  return (
    <Shot from={R10} to={R11} clamp={false}
      set={<g><Cam cx={900} cy={480} zoom={1.15}><ParisStreet v="site" /></Cam><Patch f={f} /><Paintbucket x={380} y={1000} s={1.1} /><Ladder /></g>}
      cam={[
        cut(R10, [800, 520, 1.06]),
        push(R10 + 2, T10.salt - R10 - 12, [720, 470, 1.36]),
        cut(T10.salt - 10, [1440, 628, 1.66]), // salt and pepper into his wine
        push(T10.salt - 9, 50, [1440, 634, 1.76]),
        cut(T10.cuFace, [660, 330, 1.5]), // "the worst idea in Paris"
        push(T10.cuFace + 1, 70, [660, 335, 1.62]),
        cut(T10.oi, [1150, 520, 1.5]), // "Oi! Macaroni!" (room on the left for the bubble)
        push(T10.oi + 1, 40, [1160, 515, 1.56]),
        cut(T10.drink - 2, [690, 345, 1.62]), // he drinks: fizz, and the moustache uncurls
        push(T10.drink, 30, [690, 345, 1.7]),
      ]}
      camFx={[punchIn(SPRUNG, 1.1, [690, 360]), shake(SPRUNG, 12, 10)]}
    >
      {!low ? (f < T10.salt - 10 ? <><Measure /><PainterUp /></> : <DreamAndDrink />) : null}
      {low ? <><Seasoning />{f >= T10.oi ? <Caller /> : null}</> : null}
    </Shot>
  );
};

// ---------- row 11: the kerb ----------
const P11 = "r011_peruggia";
const LAUGH = lineOff(P11) + 5;
const EARS = LAUGH + 14;
const CardFlick: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const at = R11 + 2 + i * 16;
      const t = (f - at) / 16;
      if (t < 0 || t > 1 || f > LAUGH) return null;
      return <g key={i} transform={`translate(${lerp(1130, 1230, t)} ${lerp(430, 470, t) - 120 * Math.sin(t * Math.PI)}) rotate(${-10 + 70 * t}) scale(${1.2 * (1 - 0.25 * t)})`}><rect x={-50} y={-66} width={100} height={132} {...inked("#F3EAD3", 3.5)} /><rect x={-38} y={-54} width={76} height={84} fill={["#9AA58A", "#C9A86A", "#8E9CA8", "#B98A7A"][i]} /></g>;
    })}
  </g>
);
const RedEar: React.FC<{ k: number; f: number }> = ({ k, f }) => k < 0.01 ? null : (
  <g>
    <ellipse cx={-94} cy={9} rx={20 + 9 * k} ry={26 + 12 * k} fill={`rgb(${Math.round(lerp(215, 226, k))},${Math.round(lerp(162, 66, k))},${Math.round(lerp(118, 56, k))})`} stroke={INK} strokeWidth={5} />
    <ellipse cx={30} cy={48} rx={82} ry={26} fill="#E0564A" opacity={0.28 * k} />
    {k > 0.8 ? [0, 1, 2].map((i) => { const t = ((f + i * 9) % 27) / 27; return <circle key={i} cx={-120 - 50 * t} cy={-8 - 70 * t} r={7 + 11 * t} fill="#F6F1E6" stroke="#8A7A66" strokeWidth={3} opacity={1 - t} />; }) : null}
  </g>
);
export const Row11: React.FC = () => {
  const f = useFilmFrame();
  const k = ramp(f, EARS, EARS + 16, "pop");
  return (
    <Shot from={R11} to={R12} clamp={false}
      set={<Cam cx={960} cy={560} zoom={1.25}><ParisStreet v="kerb" /></Cam>}
      cam={[
        cut(R11, [960, 560, 1.06]),
        push(R11 + 2, LAUGH - R11, [930, 560, 1.12]),
        cut(EARS - 4, [610, 590, 1.85]), // on his face: the ears
        push(EARS - 3, R12 - EARS, [600, 590, 2.0]),
      ]}
    >
      <Performer c={COWORKER_B} x={1800} y={1250} s={1.3} f={-1} stance="sit" seed="k11b"
        e={[{ at: -1e9, e: xp(X.bored, { look: [0.4, 0.8] }) }, { at: LAUGH + 5, e: X.laugh, take: true }]}
        arms={ARMS.armsFolded} moves={[laughShake({ at: LAUGH + 6, len: 60 })]} />
      <Performer c={PERUGGIA} x={560} y={1240} s={1.5} f={1} stance="sit" lines={[P11]} seed="k11p"
        e={[
          { at: -1e9, e: xp(X.smile, { look: [1, -0.3], lid: 0.35 }) },
          { at: lineOn(P11) - 2, e: xp(X.proud, { look: [0.7, -0.35], lid: 0.45, tilt: -8 }) },
          { at: LAUGH + 2, e: xp(X.hurt, { look: [1, -0.2], mouth: "flat", lid: 0.1, blush: false }), take: true },
          { at: EARS + 6, e: xp(X.hurt, { look: [0.8, 0.5], mouth: "frown", blush: false, brows: [[-0.2, 0.15], [-0.2, 0.15]] }) },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [130, -320], frontHand: [150, -420], backElbow: [60, -300], backHand: [150, -300] } },
          { at: lineOn(P11) - 2, a: { frontElbow: [130, -300], frontHand: [185, -380], backElbow: [60, -300], backHand: [150, -300] } },
          { at: LAUGH + 6, a: { frontElbow: [110, -290], frontHand: [150, -290], backElbow: [60, -300], backHand: [130, -280] }, dur: 14 },
        ]}
        frontProp={<g transform="rotate(-30)"><rect x={-10} y={-20} width={150} height={40} rx={20} {...inked("#E0B070", 4)} /><path d="M 20 -12 l 10 20 M 60 -14 l 10 20 M 100 -12 l 10 20" {...st(3, "#B8803A")} /></g>}
        headOverlay={(ff) => <RedEar k={ramp(ff, EARS, EARS + 16, "pop")} f={ff} />}
        moves={[punchlineHold({ at: EARS + 12, len: 40 })]}
      />
      <Performer c={COWORKER_A} x={1320} y={1240} s={1.5} f={-1} stance="sit" seed="k11a"
        e={[
          { at: -1e9, e: xp(X.smile, { look: [0.5, 0.8], lid: 0.4, mouth: "smirk" }) },
          { at: lineOn(P11) + 18, e: xp(X.smug, { look: [1, 0.2], brows: [[0.1, 0.2], [0.8, 1]] }) },
          { at: LAUGH, e: X.laugh, take: true },
        ]}
        arms={{ frontElbow: [120, -340], frontHand: [130, -440 + 6 * Math.sin(f * 0.4)], backElbow: [40, -300], backHand: [20, -330] }}
        frontProp={<Postcards a={-10 + 4 * Math.sin(f * 0.4)} />} lean={-4}
        moves={[laughShake({ at: LAUGH, len: 70, intensity: 1.2 })]} />
      <CardFlick f={f} />
      {k > 2 ? <g /> : null}
    </Shot>
  );
};

// ---------- row 12: the glass cases ----------
const N12 = "r012_narrator";
const KNEW = W(N12, "knew") - 4;
export const Row12: React.FC = () => {
  const f = useFilmFrame();
  const polish = 1 - ramp(f, KNEW - 4, KNEW + 4);
  const a = f * 0.36;
  const hand: [number, number] = [1010 + 46 * Math.cos(a) * polish, 470 + 46 * Math.sin(a) * polish];
  const p = { x: 620, y: 1200, s: 1.6, f: 1 as const, c: PERUGGIA };
  const wink = ramp(f, KNEW + 26, KNEW + 30) * (1 - ramp(f, KNEW + 40, KNEW + 46));
  const look = f >= KNEW ? lerp(-0.6, 0, ramp(f, KNEW, KNEW + 8)) : -0.6 + 0.2 * Math.cos(a);
  const carry = lerp(2200, -420, clamp01((f - R12) / 120));
  return (
    <Shot from={R12} to={R13}
      set={
        <g>
          <Cam cx={1250} cy={520} zoom={1.35}><SalonCarre spot="none" /></Cam>
          {/* the rest of the glazing crew goes by */}
          <Performer c={SMOCKMAN} x={carry} y={1130} s={1.15} f={-1} seed="glz" e={xp(X.focused, { look: [0.9, 0] })}
            arms={{ frontElbow: [120, -290], frontHand: [150, -330], backElbow: [70, -280], backHand: [120, -220] }}
            moves={[(ff) => ({ dy: -9 * Math.abs(Math.sin(ff * 0.28)), rot: 1.6 * Math.sin(ff * 0.28) })]}
            frontProp={<g><rect x={-240} y={-260} width={280} height={380} rx={4} fill="#DDEEF2" opacity={0.6} stroke="#7E9AA2" strokeWidth={5} /><path d="M -200 -220 l 80 -14 M -190 -190 l 40 -8" {...st(8, "#FFFFFF")} /></g>} />
        </g>
      }
      cam={[
        cut(R12, [800, 560, 1.18]),
        push(R12 + 2, KNEW - R12, [1060, 500, 1.3], "soft"),
        push(KNEW + 1, 24, [1080, 460, 1.42], "smooth"),
      ]}
      camFx={[]}
    >
      <g transform="translate(1040 140)">
        <Canvas x={0} y={0} w={560} h={700} kind="figure" />
        <rect x={-90} y={-90} width={740} height={880} fill="#DDEEF2" opacity={0.35} stroke="#7E9AA2" strokeWidth={6} />
        {/* his reflection lands exactly on the masterpiece's face */}
        <g opacity={lerp(0.42, 0.72, ramp(f, KNEW - 10, KNEW + 10))} transform={`translate(${288 + 6 * Math.cos(a) * polish} ${258 + 5 * Math.sin(a) * polish}) scale(${0.9 + 0.12 * ramp(f, KNEW, KNEW + 14, "pop")})`}>
          <Head look={{ ...PERUGGIA.look }} expr={xp(X.admire, { look: [look, 0], lid: lerp(0.4, 0.25, ramp(f, KNEW, KNEW + 6)) + 0.75 * wink, mouth: f >= KNEW ? "smirk" : "smile", tilt: -6, brows: [[0.2, 0.3], [0.5 + 0.4 * ramp(f, KNEW + 4, KNEW + 12), 0.7 + 0.5 * ramp(f, KNEW + 4, KNEW + 12)]], blush: false })} overlay={<Stache kind="waxed" color="#2A1C14" />} />
        </g>
        <path d="M -60 -40 L 100 -60 M -40 0 L 40 -10" {...st(10, "#FFFFFF")} opacity={0.7} />
        {/* a wipe gleam that follows the cloth */}
        <path d={`M ${hand[0] - 1040 - 60} ${hand[1] - 140 + 70} q 60 -150 150 -160`} {...st(16, "#FFFFFF")} opacity={0.35 * polish} />
        {f >= KNEW + 28 && f < KNEW + 46 ? <g transform={`translate(360 190) scale(${1.2 * Math.sin(clamp01((f - KNEW - 28) / 18) * Math.PI)})`}><path d="M 0 -50 Q 6 -6 50 0 Q 6 6 0 50 Q -6 6 -50 0 Q -6 -6 0 -50 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g> : null}
      </g>
      <Performer c={PERUGGIA} x={620} y={1200} s={1.6} f={1} seed="per12"
        e={[
          { at: -1e9, e: xp(X.admire, { look: [1, -0.1] }) },
          { at: R12 + 60, e: xp(X.smile, { look: [1, 0.1], mouth: "o", lid: 0.3 }) }, // huffs on the glass
          { at: R12 + 82, e: xp(X.admire, { look: [1, -0.1] }) },
          { at: KNEW - 2, e: xp(X.smug, { look: [0, 0], lid: 0.35, brows: [[0, 0.1], [0.6, 1]] }), take: true },
        ]}
        arms={{ ...reachFront(p, hand), backElbow: [-46, -282], backHand: [-56, -198] }}
        frontProp={<path d="M -30 -30 Q 20 -50 40 0 Q 20 40 -30 30 Z" {...inked("#E9E2D2", 4)} />} propOver
        lean={3}
        moves={[(ff) => ({ lean: 2 * Math.sin(ff * 0.36) * polish }), freeze({ at: KNEW + 2, len: 16, intensity: 0.2 }), punchlineHold({ at: KNEW + 20, len: 34 })]} />
    </Shot>
  );
};
void EASE; void bump; void rowTo;
