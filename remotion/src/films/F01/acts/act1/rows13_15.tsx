// Rows 13-15: the five quick gags (one full shot each), the official, the two versions.
import React from "react";
import { INK, inked } from "../../../../sketch/kit";
import { bump, clamp01, cut, doubleTake, EASE, headTilt, hop, impact, lerp, nod, noise, punchIn, punchlineHold, push, ramp, shake, shrug, slowTurn, sweatDrop, walkCycle, wobble } from "../../../../rigs/moves";
import { Cam, Marks, SignText, periodFont } from "../../../../sets/f01/common";
import { Panel } from "../../../../sets/f01/Inserts";
import { NotreDame, ParisStreet } from "../../../../sets/f01/ParisStreet";
import { Canvas, Hooks } from "../../../../sets/f01/Paintings";
import { SalonCarre } from "../../../../sets/f01/SalonCarre";
import { Hat } from "../../cast/costume";
import { ARMS, X, xp, type CastMember } from "../../cast/Person";
import { GUARD, OFFICIAL, PERUGGIA, PHOTOGRAPHER, SMOCKMAN, SUPERVISOR } from "../../cast/cast";
import { Clipboard, Finger, Newspaper, Palm } from "../../props";
import { WallClock } from "../../sb/actA";
import { lineOff, lineOn, rowFrom, useFilmFrame } from "../../anim/clock";
import { reachBack, reachFront } from "../../anim/ik";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import { arc, bob, Burst, Card, Dust, laughShake, jolt, Notes, pop, Pop, Snore, st, W } from "./parts";
import { SetLook } from "../../anim/look";

const R13 = rowFrom("13");
const R14 = rowFrom("14");
const R15 = rowFrom("15");
const R16 = rowFrom("16");
const N = "r013_narrator";
export const T13 = {
  a: R13,
  b: W(N, "inside") - 3,
  hivis: W(N, "hi-vis") - 2,
  put: W(N, "put") - 3,
  nobody: W(N, "nobody"),
  c: W(N, "fewer") - 3,
  whopping: W(N, "whopping") - 2,
  d: W(N, "paintings") - 4,
  hooks: W(N, "hooks") - 4,
  e: W(N, "photographers") - 5,
  took: W(N, "without") - 6,
};

// ---------- 13a: CLOSED MONDAYS ----------
const Gag13a: React.FC = () => {
  const f = useFilmFrame();
  const drop = ramp(f, R13 + 2, R13 + 10, "in");
  const y = lerp(-520, 0, drop) + 18 * wobble(f, R13 + 10, 20, 2);
  const sw = 9 * wobble(f, R13 + 10, 46, 3) + (f > R13 + 56 ? 0.8 * Math.sin(f * 0.1) : 0);
  // a visitor reads it, then notices us
  return (
    <Shot from={T13.a} to={T13.b} clamp={false}
      set={<Cam cx={560} cy={620} zoom={1.7}><ParisStreet v="louvre" /></Cam>}
      cam={[cut(R13, [960, 540, 1]), push(R13 + 12, T13.b - R13 - 12, [960, 500, 1.1])]}
      camFx={[shake(R13 + 10, 10, 8)]}
    >
      <Performer c={{ ...GUARD }} x={1560} y={1330} s={1.45} f={-1} seed="g13a"
        e={[
          { at: -1e9, e: xp(X.smug, { look: [0.9, -0.2], mouth: "smirk" }) },
          { at: R13 + 34, e: xp(X.proud, { look: [0.2, 0], lid: 0.45 }) },
        ]}
        arms={[{ at: -1e9, a: { ...ARMS.hips, ...reachFront({ x: 1560, y: 1330, s: 1.45, f: -1, c: GUARD }, [1330, 560], -1) } }, { at: R13 + 18, a: ARMS.behindBack, dur: 12 }]}
        moves={[nod({ at: R13 + 14, len: 12 }), headTilt({ at: R13 + 40, deg: -5, len: 30 })]} />
      <g transform={`translate(800 ${y + 40}) rotate(${sw} 0 -300)`}>
        <path d="M -260 -10 L 0 -420 L 260 -10" {...st(8, "#7A6A54")} />
        <rect x={-430} y={-20} width={860} height={380} rx={14} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={10} />
        <rect x={-404} y={6} width={808} height={328} rx={6} fill="none" stroke="#3A2E26" strokeWidth={3} />
        <SignText x={0} y={140} size={80} color="#9A2E2A" weight={900}>FERMÉ LE LUNDI</SignText>
        <SignText x={0} y={264} size={76} color="#2A211B">CLOSED MONDAYS</SignText>
      </g>
    </Shot>
  );
};

// ---------- 13b: identical men in white smocks ----------
const SMOCK_X = [130, 410, 690, 970];
const SUP = { x: 1610, y: 1230, s: 1.5, f: -1 as const, c: SUPERVISOR };
const SHUF = W(N, "1911") - 4;
const HiVis: React.FC<{ k: number; f: number }> = ({ k, f }) => k < 0.02 ? null : (
  <g transform={`translate(0 -250) scale(${0.7 + 0.3 * k})`} opacity={Math.min(1, k * 1.4)}>
    <path d="M -66 -138 L -30 -138 L 8 -60 L 44 -138 L 72 -138 L 108 92 L -108 92 Z" {...inked("#D8F03A", 5)} />
    <path d="M -96 10 L 98 10 M -102 56 L 104 56" stroke="#F4F6F0" strokeWidth={22} />
    <path d="M -96 10 L 98 10 M -102 56 L 104 56" stroke="#9AA58A" strokeWidth={3} />
    <path d="M -50 -136 L -60 90 M 62 -136 L 70 90" stroke="#F4F6F0" strokeWidth={14} />
    <path d={`M ${-120 + 260 * ((f % 24) / 24)} -110 l 30 190`} stroke="#FFFFFF" strokeWidth={14} opacity={0.5} />
  </g>
);
const CountTag: React.FC<{ f: number; at: number; x: number; y: number; n: string; out: number }> = ({ f, at, x, y, n, out }) => (
  <Pop f={f} at={at} out={out} x={x} y={y} rot={((x * 7) % 9) - 4}>
    <circle r={54} {...inked("#F7F3E9", 5)} />
    <text y={22} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={64} fill="#9A2E2A">{n}</text>
  </Pop>
);
const Gag13b: React.FC = () => {
  const f = useFilmFrame();
  const hv = ramp(f, T13.hivis, T13.hivis + 7, "pop") * (1 - ramp(f, T13.put - 4, T13.put + 4));
  const c0 = T13.b + 14;
  const COUNT = [c0, c0 + 13, c0 + 26, c0 + 39];
  // the pointing hand sweeps along the men
  const aimX = f < SHUF
    ? [130, 410, 690, 970].reduce((v, x, i) => lerp(v, x, ramp(f, COUNT[i] - 8, COUNT[i], "smooth")), 60)
    : lerp(lerp(970, 130, ramp(f, SHUF + 26, SHUF + 34)), 1240, ramp(f, T13.nobody - 14, T13.nobody));
  const giveUp = T13.nobody + 14;
  const tossed = ramp(f, giveUp, giveUp + 22, "linear");
  const clip = arc(tossed, [1500, 700], [2080, 1200], 330);
  // everyone swaps places
  const swap = [[0, 690], [1, 970], [2, 130], [3, 410]] as const;
  return (
    <Shot from={T13.b} to={T13.c} clamp={false}
      set={<SalonCarre spot="none" />}
      cam={[
        cut(T13.b, [760, 600, 1.16]),
        push(T13.b + 4, SHUF - T13.b, [980, 600, 1.16], "soft"),
        push(T13.hivis - 6, 12, [760, 640, 1.34], "smooth"), // the hi-vis vests
        push(T13.put - 4, 14, [1120, 620, 1.3], "smooth"), // one more man joins the line
        cut(T13.nobody + 8, [1480, 560, 1.5]), // the supervisor gives up
        push(T13.nobody + 9, T13.c - T13.nobody - 9, [1480, 560, 1.58]),
      ]}
    >
      {SMOCK_X.map((x, i) => {
        const to = swap[i][1];
        return (
          <Performer key={x} c={SMOCKMAN} x={x} y={1180} s={1.2} f={1} seed={`sm${i}`}
            path={[{ at: SHUF + 2 + i, x: to, y: i % 2 ? 1150 : 1200, dur: 24, gait: "walk" }, { at: SHUF + 26 + i, x: to, y: 1180, dur: 6, gait: "none" }]}
            e={[
              { at: -1e9, e: xp(X.neutral, { look: [0.8, 0], mouth: "smile" }) },
              { at: COUNT[i], e: xp(X.smile, { look: [1, -0.1] }), dur: 4 },
              { at: SHUF, e: xp(X.smile, { look: [0.2, 0], lid: 0.4 }) },
              { at: T13.hivis, e: xp(X.beam, { lid: 0.4, look: [0, 0], blush: false }), take: true },
              { at: T13.put + 4, e: xp(X.neutral, { look: [0.9, 0], mouth: "smile" }) },
            ]}
            arms={[{ at: -1e9, a: ARMS.down }, { at: T13.hivis, a: ARMS.hips }, { at: T13.put, a: ARMS.down }]}
            moves={[nod({ at: COUNT[i], len: 10 }), jolt({ at: T13.hivis + i * 2, intensity: 0.5 })]}
            between={<HiVis k={hv} f={f + i * 5} />}
          />
        );
      })}
      {f < SHUF ? COUNT.map((at, i) => <CountTag key={i} f={f} at={at} out={SHUF - 4} x={SMOCK_X[i] + 20} y={360} n={`${i + 1}`} />) : null}
      {f >= SHUF ? ["4", "2", "3?", "7"].map((n, i) => <CountTag key={n} f={f} at={SHUF + 28 + i * 4} out={T13.hivis - 6} x={SMOCK_X[i] + 20} y={360} n={n} />) : null}
      {/* put one on, and nobody asks: he slides into the line */}
      <Performer c={PERUGGIA} x={1250} y={1180} s={1.2} f={1} seed="per13" from={T13.put - 2}
        pose={[{ at: T13.put - 3, p: { dy: 640 }, dur: 0 }, { at: T13.put, p: { dy: 0 }, dur: 10, ease: "pop" }]}
        e={[
          { at: -1e9, e: xp(X.casual, { look: [0.6, -0.5], mouth: "o", sweat: false }) },
          { at: T13.nobody - 4, e: xp(X.casual, { look: [1, 0], mouth: "forced", sweat: true }), take: true },
          { at: T13.nobody + 24, e: xp(X.smug, { look: [0, 0] }) },
        ]}
        arms={ARMS.behindBack} moves={[impact({ at: T13.put + 8 }), bob({ at: T13.put + 12, len: 20, amp: 4, speed: 0.5 })]} />
      <Performer c={SUPERVISOR} x={SUP.x} y={SUP.y} s={SUP.s} f={-1} seed="sup"
        e={[
          { at: -1e9, e: xp(X.focused, { look: [1, 0.1], mouth: "tiny" }) },
          { at: SHUF + 6, e: xp(X.confused, { look: [1, 0.1] }), take: true },
          { at: T13.hivis, e: xp(X.shocked, { look: [1, 0], mouth: "o" }), take: true },
          { at: T13.put + 6, e: xp(X.confused, { look: [1, 0.2], sweat: true }), take: true },
          { at: T13.nobody + 4, e: xp(X.confused, { look: [0.2, 0], sweat: true, mouth: "wavy" }) },
          { at: giveUp, e: xp(X.tired, { mouth: "flat", lid: 0.7, sweat: true }), take: true },
        ]}
        arms={[
          { at: -1e9, a: { ...reachFront(SUP, [Math.max(1300, aimX + 320), 560 + 10 * Math.sin(f * 0.5)], -1), backElbow: [80, -290], backHand: [110, -380] } },
          { at: giveUp, a: { ...ARMS.shrug } , dur: 10 },
          { at: giveUp + 20, a: ARMS.down, dur: 12 },
        ]}
        frontProp={f < giveUp - 2 ? <Finger a={180} /> : undefined}
        backProp={f < giveUp ? <Clipboard tally={f >= SHUF} /> : undefined}
        backPropOver
        moves={[...COUNT.map((at) => nod({ at, len: 9 })), doubleTake({ at: T13.put + 2, intensity: 0.6, beat: 6, len: 20 }), shrug({ at: giveUp, len: 18 }), punchlineHold({ at: giveUp + 18, len: 30 })]} />
      {f >= giveUp && tossed < 1 ? <g transform={`translate(${clip[0]} ${clip[1]}) rotate(${tossed * 420})`}><Clipboard tally /></g> : null}
    </Shot>
  );
};

// ---------- 13c: one guard, one very long corridor ----------
const VP = { x: 960, y: 500 };
const Corridor: React.FC = () => {
  const wall = (t: number, x0: number) => lerp(x0, VP.x + (x0 < VP.x ? -70 : 70), t);
  const quad = (t0: number, t1: number, side: -1 | 1) => {
    const x0 = side < 0 ? -700 : 2620;
    const X0 = wall(t0, x0);
    const X1 = wall(t1, x0);
    const top = (t: number, o: number) => lerp(-60 + o, VP.y - 60 + o * 0.08, t);
    const bot = (t: number, o: number) => lerp(820 - o, VP.y + 26 - o * 0.08, t);
    return { X0, X1, yt0: top(t0, 120), yt1: top(t1, 120), yb0: bot(t0, 160), yb1: bot(t1, 160) };
  };
  const ts = [0.02, 0.27, 0.46, 0.6, 0.705, 0.785, 0.845, 0.89, 0.925, 0.95, 0.97];
  const cols = ["#8E9A6A", "#6E8A92", "#7E6E5A", "#A8785A", "#5E6A7A"];
  return (
    <g>
    <SetLook name="salonDay" />
      <rect x={-900} y={-700} width={3800} height={2600} fill="#B0624F" />
      <path d={`M -900 -700 L ${VP.x - 70} ${VP.y - 90} L ${VP.x + 70} ${VP.y - 90} L 2800 -700 Z`} fill="#E4D3AE" />
      <path d={`M -900 1700 L ${VP.x - 70} ${VP.y + 50} L ${VP.x + 70} ${VP.y + 50} L 2800 1700 Z`} fill="#C4935F" />
      {[-0.6, -0.2, 0.2, 0.6].map((k) => <path key={k} d={`M ${VP.x + k * 100} ${VP.y + 50} L ${VP.x + k * 2400} 1700`} stroke="#B07F50" strokeWidth={4} />)}
      <rect x={VP.x - 70} y={VP.y - 90} width={140} height={140} fill="#9A5444" />
      {([-1, 1] as const).map((side) => ts.slice(0, -1).map((t0, i) => {
        const t1 = lerp(t0, ts[i + 1], 0.8);
        const q = quad(t0, t1, side);
        const m = (a: number, b: number, k: number) => lerp(a, b, k);
        const b = 0.1;
        return (
          <g key={`${side}${i}`}>
            <path d={`M ${q.X0} ${q.yt0} L ${q.X1} ${q.yt1} L ${q.X1} ${q.yb1} L ${q.X0} ${q.yb0} Z`} fill="#C9A04A" stroke="#6B5A4C" strokeWidth={3} strokeLinejoin="round" />
            <path d={`M ${m(q.X0, q.X1, b)} ${m(q.yt0, q.yb0, b)} L ${m(q.X0, q.X1, 1 - b)} ${m(q.yt1, q.yb1, b)} L ${m(q.X0, q.X1, 1 - b)} ${m(q.yt1, q.yb1, 1 - b)} L ${m(q.X0, q.X1, b)} ${m(q.yt0, q.yb0, 1 - b)} Z`} fill={cols[(i + (side > 0 ? 2 : 0)) % cols.length]} />
          </g>
        );
      }))}
      <rect x={-900} y={-700} width={3800} height={2600} fill="#F1E6D2" opacity={0.14} />
    </g>
  );
};
const Gag13c: React.FC = () => {
  const f = useFilmFrame();
  const wake = T13.whopping;
  const n = Math.round(lerp(1, 250000, ramp(f, wake + 4, W(N, "million"), "in")) / 1) ;
  const objects = f < wake + 4 ? 0 : n;
  return (
    <Shot from={T13.c} to={T13.d} clamp={false}
      set={<Corridor />}
      cam={[
        cut(T13.c, [965, 452, 4.6]), // a big sleepy face
        push(T13.c + 1, wake - T13.c - 6, [965, 455, 4.9]),
        push(wake - 3, 34, [960, 520, 1], "smooth"), // ...and everything he has to guard
        push(wake + 32, 60, [960, 520, 0.94]),
      ]}
      overlay={
        <g>
          <Pop f={f} at={W(N, "hundred", 0) - 4} out={T13.whopping - 8} x={960} y={150} rot={-2}><Card text="Guards: under 150" size={56} /></Pop>
          {f >= wake + 8 ? <g transform={`translate(960 130) rotate(-1) scale(${pop(f, wake + 8)})`}><Card text={`Objects: ${objects.toLocaleString("en-US")}`} size={72} color="#9A2E2A" w={860} /></g> : null}
        </g>
      }
    >
      <g transform="translate(960 600) scale(1)">
        <rect x={-34} y={-90} width={68} height={96} rx={6} {...inked("#7A5236", 2)} />
      </g>
      <Performer c={GUARD} x={955} y={600} s={0.27} f={1} stance="sit" seed="g13c" blinks={f > wake}
        e={[
          { at: -1e9, e: xp(X.tired, { mouth: "smile", lid: 1, tilt: 14 }) },
          { at: wake - 6, e: xp(X.shocked, { look: [0, 0], mouth: "o" }), take: true, dur: 4 },
          { at: wake + 14, e: xp(X.panic, { look: [1, 0] }) },
          { at: wake + 26, e: xp(X.panic, { look: [-1, 0] }) },
          { at: wake + 40, e: xp(X.tired, { mouth: "flat", lid: 1 }) },
        ]}
        arms={ARMS.down}
        moves={[(ff) => ff < wake - 6 ? { sink: 10 * Math.sin(ff * 0.1), tilt: 6 * Math.sin(ff * 0.1) } : null, jolt({ at: wake - 5, intensity: 0.8 })]} />
      <Snore f={f} from={T13.c} to={wake - 8} x={992} y={418} s={0.36} />
      <path d="M 990 612 l 0 0" />
    </Shot>
  );
};

// ---------- 13d: off four hooks, like a coat off a peg ----------
const CAPMAN: CastMember = { ...SMOCKMAN, hat: "flatCap", hatColor: "#6E6152" };
const Gag13d: React.FC = () => {
  const f = useFilmFrame();
  const P = { x: 560, y: 1200, s: 1.5, f: 1 as const, c: CAPMAN };
  const lift = ramp(f, T13.hooks, T13.hooks + 6, "pop");
  const away = ramp(f, T13.hooks + 7, T13.hooks + 18, "smooth");
  const cap = T13.hooks + 15;
  const cx = lerp(1010, 800, away);
  const cy = lerp(430, 700, away) - 46 * lift * (1 - away);
  const grab = ramp(f, T13.d + 10, T13.d + 20, "smooth");
  const handF: [number, number] = [lerp(760, cx - 130, grab), lerp(760, cy + 130, grab)];
  const capT = ramp(f, cap, cap + 8, "smooth");
  const capPos = arc(capT, [P.x + 20, 300], [1080, 330], 120);
  const tug = f >= T13.hooks - 8 && f < T13.hooks ? 6 * Math.sin(f * 2) : 0;
  return (
    <Shot from={T13.d} to={T13.e} clamp={false}
      set={<g><SalonCarre spot="none" /><rect x={-400} y={96} width={2720} height={674} fill="#B0624F" /><rect x={-400} y={96} width={2720} height={674} fill="#F1E6D2" opacity={0.16} /><g transform="translate(0 0)"><Hooks cx={1010} y={300} spread={340} s={2} /></g></g>}
      cam={[cut(T13.d, [860, 540, 1.12]), push(T13.d + 1, T13.e - T13.d, [880, 530, 1.22])]}
      camFx={[shake(T13.hooks, 6, 6)]}
    >
      <g transform={`translate(${cx + tug} ${cy}) rotate(${-8 * away + tug * 0.2})`}><Canvas x={-190} y={-150} w={380} h={300} kind="landscape" /></g>
      {f < T13.hooks ? <g clipPath="url(#never)" /> : null}
      {f >= cap ? <g transform={`translate(${capPos[0]} ${capPos[1]}) rotate(${-20 + 28 * capT + 8 * wobble(f, cap + 8, 14)}) scale(1.5)`}><g transform="translate(0 84)"><Hat kind="flatCap" color="#6E6152" /></g></g> : null}
      <Burst f={f} at={T13.hooks} x={1010} y={320} r={150} n={8} />
      <Performer c={CAPMAN} x={P.x} y={P.y} s={P.s} f={1} seed="cap" noHat={f >= cap}
        e={[
          { at: -1e9, e: xp(X.bored, { look: [1, -0.4], mouth: "o", lid: 0.45 }) },
          { at: T13.hooks - 8, e: xp(X.bored, { look: [1, -0.2], mouth: "flat" }) },
          { at: T13.hooks + 6, e: xp(X.smile, { look: [1, 0.3], lid: 0.5 }) },
          { at: cap + 6, e: xp(X.smug, { look: [1, -0.3] }), take: true },
        ]}
        arms={{ ...reachFront(P, handF, 1), ...(f >= cap - 4 && f < cap + 14 ? { backElbow: [60, -500] as [number, number], backHand: [120, -600] as [number, number] } : { backElbow: [-46, -282] as [number, number], backHand: [-56, -198] as [number, number] }) }}
        moves={[bob({ at: T13.d, len: 34, amp: 5, speed: 0.4 }), impact({ at: T13.hooks })]} />
      <Notes f={f} from={T13.d - 10} to={T13.hooks - 14} x={720} y={420} s={1.1} />
    </Shot>
  );
};

// ---------- 13e: the photographers, the paintings and the sign-out book nobody ever opened ----------
const Gag13e: React.FC = () => {
  const f = useFilmFrame();
  const t1 = T13.e;
  const back = T13.e + 44;
  const x1 = lerp(-160, 1130, clamp01((f - t1) / 42));
  const x2 = lerp(1180, -420, clamp01((f - back) / 56));
  const second = f >= back;
  const turn = f >= T13.e + 34 ? ramp(f, T13.e + 34, T13.e + 42) : 0;
  return (
    <Shot from={T13.e} to={R14} clamp={false}
      set={<SalonCarre spot="none" />}
      cam={[cut(T13.e, [900, 560, 1.12]), push(T13.e + 4, 44, [1000, 560, 1.2]), push(back - 2, 40, [860, 560, 1.16], "smooth"), push(T13.took, 20, [1200, 640, 1.46], "smooth"), push(T13.took + 21, Math.max(4, R14 - T13.took - 21), [1180, 650, 1.6])]}
    >
      {!second ? (
        <Performer c={PHOTOGRAPHER} x={x1} y={1230} s={1.45} f={1} seed="ph1"
          e={[{ at: -1e9, e: xp(X.smile, { look: [1, 0], lid: 0.5 }) }, { at: T13.e + 24, e: xp(X.polite, { look: [1, -0.1] }) }]}
          arms={{ frontElbow: [80, -260], frontHand: [40, -230], backElbow: [-46, -282], backHand: [-56, -198], backHidden: true }}
          moves={[walkCycle({ at: t1, len: 46, steps: 4 }), (ff) => ({ hatLift: 44 * bump(ff, T13.e + 22, 18) })]}
          between={<g transform="translate(-120 -250) rotate(-10)"><Canvas x={-120} y={-90} w={240} h={180} kind="landscape" /></g>} />
      ) : (
        <Performer c={PHOTOGRAPHER} x={x2} y={1230} s={1.45} f={-1} seed="ph2" 
          e={xp(X.smile, { look: [1, 0], lid: 0.45, mouth: "grin" })}
          arms={{ frontElbow: [120, -380], frontHand: [90, -560], backElbow: [-90, -420], backHand: [-70, -590] }}
          moves={[walkCycle({ at: back, len: 62, steps: 3.6 })]}
          behind={<g transform="translate(0 -760) rotate(-4)"><Canvas x={-260} y={-150} w={520} h={280} kind="sea" /></g>} />
      )}
      {/* the sign-out book: never opened to anything but cobwebs */}
      <g transform="translate(1060 1010)">
        <path d="M -16 -150 L -26 150 M 16 -150 L 26 150" {...st(20)} /><path d="M -16 -150 L -26 150 M 16 -150 L 26 150" {...st(11, "#8E6440")} />
        <g transform="translate(0 -200) rotate(-4) scale(1.45)">
          <path d="M -150 46 L -120 -120 L 120 -120 L 150 46 Z" {...inked("#8E6440", 5)} />
          <path d="M -136 30 Q -70 6 0 30 L 0 -100 Q -60 -122 -112 -104 Z M 136 30 Q 70 6 0 30 L 0 -100 Q 60 -122 112 -104 Z" {...inked("#FBF6E6", 4.5)} />
          <text x={-60} y={-62} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={25} fill="#7F2338">SORTIES</text>
          <text x={60} y={-62} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={25} fill="#7F2338">1911</text>
          {[-38, -18, 2].map((y) => <path key={y} d={`M -108 ${y} l 92 -6 M 16 ${y - 6} l 92 6`} stroke="#B9AE94" strokeWidth={3} fill="none" />)}
          <path d="M 112 -104 L 40 -10 M 112 -104 L 20 -60 M 112 -104 L 118 20 M 96 -84 Q 84 -66 100 -56 Q 112 -52 116 -60 M 78 -60 Q 60 -34 92 -26 Q 108 -22 117 -28" fill="none" stroke="#8C867A" strokeWidth={2.6} />
          {f >= T13.took ? <g transform={`translate(52 ${lerp(-150, -18 + 5 * Math.sin(f * 0.16), ramp(f, T13.took + 2, T13.took + 26, "out"))})`}><path d="M 0 -300 L 0 0" stroke="#6B665C" strokeWidth={2.4} /><circle r={15} {...inked("#2A2622", 3)} /><path d="M -12 -6 l -16 -10 M -13 2 l -18 4 M -10 9 l -12 13 M 12 -6 l 16 -10 M 13 2 l 18 4 M 10 9 l 12 13" {...st(4)} /><circle cx={-5} cy={-3} r={4} fill="#fff" /><circle cx={6} cy={-3} r={4} fill="#fff" /></g> : null}
        </g>
      </g>
      {/* the guard: nothing has ever been more interesting than LE MATIN */}
      <g><rect x={1450} y={880} width={280} height={30} rx={6} {...inked("#8E6440", 4)} /><path d="M 1470 910 l 0 200 M 1710 910 l 0 200" {...st(16)} /></g>
      <Performer c={GUARD} x={1600} y={1240} s={1.4} f={-1} stance="sit" seed="g13e"
        e={[
          { at: -1e9, e: xp(X.bored, { look: [0.4, 0.9], lid: 0.7 }) },
          { at: T13.e + 30, e: xp(X.bored, { look: [0.5, 0.9], lid: 0.6, brows: [[0.5, 0.6], [0.5, 0.6]] }) },
          { at: T13.e + 48, e: xp(X.bored, { look: [0.4, 0.9], lid: 0.75, mouth: "smirk" }) },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [130, -330], frontHand: [170, -380], backElbow: [60, -330], backHand: [150, -390] } },
          { at: T13.e + 34, a: { frontElbow: [130, -350], frontHand: [160, -420], backElbow: [60, -330], backHand: [150, -420] } },
        ]}
        frontProp={<Newspaper a={-10 - 6 * Math.sin(turn * Math.PI)} headline="LE MATIN" />} propOver
        moves={[headTilt({ at: T13.e + 60, deg: 8, len: 30 })]} />
    </Shot>
  );
};

export const Row13: React.FC = () => <><Gag13a /><Gag13b /><Gag13c /><Gag13d /><Gag13e /></>;

// ---------- row 14: the official ----------
const O14 = "r014_official";
const ABOUT = "r014_narrator_b";
const BELL = lineOff(O14) + 3;
const TOWERS = W(O14, "towers") - 6;
export const Row14: React.FC = () => {
  const f = useFilmFrame();
  const ring = f >= BELL ? wobble(f, BELL, 46, 4) : 0;
  return (
    <Shot from={R14} to={R15} clamp={false}
      set={<g><Cam cx={1180} cy={520} zoom={1.3}><ParisStreet v="louvre" /></Cam>
        {/* the towers rock when the bell rings */}
        <g transform={`rotate(${1.6 * ring} 1558 590)`}><NotreDame x={1558} y={592} s={0.81} color="#A9B4BA" /></g>
        {f >= BELL - 1 ? <g transform={`translate(1558 ${210}) rotate(${26 * ring})`}><path d="M -46 40 Q -40 -30 0 -36 Q 40 -30 46 40 Q 0 54 -46 40 Z" {...inked("#D9B45A", 5)} /><circle cx={0} cy={50} r={12} {...inked("#8A6A48", 4)} /></g> : null}
        {f >= BELL ? <g opacity={1 - clamp01((f - BELL - 22) / 22)}><Marks x={1460} y={190} s={0.9} rot={-60} /><Marks x={1656} y={190} s={0.9} rot={60} /></g> : null}
      </g>}
      cam={[
        cut(R14, [960, 540, 1.04]),
        push(R14 + 2, 60, [860, 500, 1.12]),
        push(lineOn(O14) - 6, 12, [900, 480, 1.2], "smooth"),
        push(lineOn(O14) + 10, TOWERS - lineOn(O14) - 14, [880, 470, 1.26]),
        push(TOWERS, 12, [1130, 440, 1.16], "smooth"), // the towers, right behind him
        cut(lineOn(ABOUT) - 9, [770, 400, 1.75]), // "Yeah... about that."
        push(lineOn(ABOUT) - 8, 54, [770, 400, 1.95]),
      ]}
      camFx={[shake(BELL, 8, 12), punchIn(lineOff(ABOUT) + 2, 1.06, [770, 390])]}
    >
      <Performer c={OFFICIAL} x={-260} y={1300} s={1.75} f={1} lines={[O14]} seed="off" mouthStyle="smile"
        path={[{ at: R14, x: 760, y: 1300, dur: 40, ease: "out", gait: "walk" }]}
        e={[
          { at: -1e9, e: xp(X.proud, { look: [0.7, -0.2], lid: 0.6 }) },
          { at: R14 + 42, e: xp(X.smug, { look: [0.2, 0], lid: 0.55 }) },
          { at: lineOn(O14) - 2, e: xp(X.proud, { look: [0.5, -0.2], lid: 0.45, mouth: "smirk" }), take: true },
          { at: TOWERS - 2, e: xp(X.triumph, { look: [0.9, -0.3], lid: 0.25 }), take: true },
          { at: lineOff(O14) + 4, e: xp(X.proud, { look: [0, 0], lid: 0.75, mouth: "smirk" }) },
          { at: lineOn(ABOUT) + 10, e: xp(X.proud, { look: [0.8, 0], lid: 0.35, mouth: "flat", brows: [[0.2, 0.2], [0.5, 0.7]], tilt: -4 }) },
          { at: lineOn(ABOUT) + 24, e: xp(X.casual, { look: [0, 0], mouth: "forced", tilt: 0, sweat: false, pupilScale: 0.7 }), take: true },
        ]}
        arms={[
          { at: -1e9, a: ARMS.hips },
          { at: R14 + 46, a: { ...ARMS.down, frontElbow: [110, -290], frontHand: [40, -350], backElbow: [-90, -290], backHand: [-20, -350] } }, // tugs his lapels
          { at: lineOn(O14) - 2, a: { ...ARMS.hips, frontElbow: [150, -330], frontHand: [230, -420] } },
          { at: W(O14, "might") - 2, a: { ...ARMS.hips, frontElbow: [150, -300], frontHand: [210, -330] } },
          { at: TOWERS, a: { ...ARMS.hips, frontElbow: [170, -360], frontHand: [280, -440] }, dur: 7 },
          { at: lineOff(O14) + 4, a: ARMS.hips },
        ]}
        frontProp={f >= lineOn(O14) - 2 && f < lineOff(O14) + 4 ? <Palm a={f >= TOWERS ? 70 : 20} skin="#E9A98C" /> : undefined} propOver
        lean={-8}
        moves={[hop({ at: W(O14, "notre-dame") - 4, height: 24, air: 8, intensity: 0.5 }), (ff) => ({ hatLift: 14 * bump(ff, W(O14, "towers"), 16) }), sweatDrop({ at: lineOn(ABOUT) + 22, len: 24 }), punchlineHold({ at: lineOn(ABOUT) + 28, len: 44 })]} />
    </Shot>
  );
};

// ---------- row 15: two versions ----------
const N15 = "r015_narrator";
const EITHER = W(N15, "either") - 5;
const OR = W(N15, "or") - 4;
const WALK = W(N15, "just") - 6;
const CalPage: React.FC<{ day: string; num: string; month: string }> = ({ day, num, month }) => (
  <g>
    <rect x={-330} y={-330} width={660} height={700} rx={10} fill="#F7F0DE" stroke="#3A2E26" strokeWidth={8} />
    <rect x={-330} y={-330} width={660} height={130} rx={10} fill="#9A2E2A" stroke="#3A2E26" strokeWidth={8} />
    <text y={-238} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={82} letterSpacing={6} fill="#F7F0DE">{day}</text>
    <text y={150} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={330} fill="#2A211B">{num}</text>
    <text y={300} textAnchor="middle" fontFamily={periodFont} fontWeight={700} fontSize={84} letterSpacing={4} fill="#2A211B">{month}</text>
  </g>
);
const CalendarShot: React.FC = () => {
  const f = useFilmFrame();
  const flip = W(N15, "monday") - 6;
  const tear = (i: number) => ramp(f, flip - 20 + i * 12, flip - 6 + i * 12, "in");
  return (
    <Shot from={R15} to={EITHER}
      set={<g><rect width={1920} height={1080} fill="#9AA58A" /><rect y={760} width={1920} height={320} fill="#6E4A30" /><rect width={1920} height={1080} fill="#F1E6D2" opacity={0.22} /></g>}
      cam={[cut(R15, [960, 540, 1]), push(R15 + 2, EITHER - R15, [960, 520, 1.14])]}
    >
      <circle cx={960} cy={120} r={12} {...inked("#7E8C90", 4)} />
      <g transform={`translate(960 500) scale(1.02) rotate(${1.5 * wobble(f, flip + 18, 24, 2)})`}>
        <CalPage day="MONDAY" num="21" month="AUGUST 1911" />
        {[{ d: "SUNDAY", n: "20" }, { d: "SATURDAY", n: "19" }].map((p, i) => {
          const t = tear(1 - i);
          return t >= 1 ? null : <g key={p.n} transform={`translate(${260 * t} ${900 * t * t}) rotate(${28 * t})`}><CalPage day={p.d} num={p.n} month="AUGUST 1911" /></g>;
        })}
      </g>
    </Shot>
  );
};

const CLOSET: React.FC<{ f: number }> = ({ f }) => {
  const hrs = lerp(19, 31, clamp01((f - EITHER) / 62));
  const mop = ramp(f, EITHER + 30, EITHER + 36, "in");
  return (
    <g>
      <rect width={1920} height={1080} fill="#2E3450" />
      <rect x={460} y={20} width={1000} height={1080} fill="#4A4060" stroke="#2A2440" strokeWidth={6} />
      <rect x={540} y={90} width={840} height={1000} fill="#1E1A2C" />
      {[620, 700, 1260].map((x) => <path key={x} d={`M ${x} 100 L ${x + 30} 1000`} stroke="#7A6450" strokeWidth={18} />)}
      <Performer c={PERUGGIA} x={960} y={1390} s={1.95} f={1} seed="closet"
        e={[
          { at: -1e9, e: xp(X.sidelong, { look: [1, 0], lid: 0.15 }) },
          { at: EITHER + 14, e: xp(X.sidelong, { look: [-1, 0], lid: 0.15 }) },
          { at: EITHER + 34, e: xp(X.shocked, { look: [0.2, -1], mouth: "o", lid: 0 }), take: true },
          { at: EITHER + 48, e: xp(X.tired, { mouth: "wavy" }) },
        ]}
        arms={ARMS.holdFront}
        moves={[impact({ at: EITHER + 36 }), sweatDrop({ at: EITHER + 4, len: 24 })]} />
      {/* the mop falls on his head */}
      <g transform={`translate(1200 380) rotate(${-64 * mop + 5 * wobble(f, EITHER + 36, 16)} 80 560)`}>
        <path d="M 40 -40 L 80 620" {...st(26)} /><path d="M 40 -40 L 80 620" {...st(16, "#A8885A")} />
        <path d="M -50 -110 Q 40 -190 120 -100 L 140 10 Q 90 -20 70 10 Q 40 -20 20 14 Q -10 -16 -40 10 Z" {...inked("#D9D2C2", 5)} />
      </g>
      <WallClock x={1640} y={260} r={110} h={Math.floor(hrs) % 24} m={Math.floor((hrs % 1) * 60)} />
    </g>
  );
};
const DAWN: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect width={1920} height={1080} fill="#F2D6A8" />
    <circle cx={1640} cy={lerp(300, 150, clamp01((f - OR) / 70))} r={90} fill="#FFE9B0" />
    <rect x={0} y={760} width={1920} height={320} fill="#CDBFA6" />
    <rect x={200} y={40} width={1300} height={740} fill="#E4D9C0" stroke="#6B5A4C" strokeWidth={4} />
    <rect x={640} y={250} width={430} height={530} fill="#6E7A86" stroke="#6B5A4C" strokeWidth={4} />
    <SignText x={855} y={190} size={64} color="#6B5A4C">ENTRÉE DU PERSONNEL</SignText>
    <Performer c={PERUGGIA} x={-160} y={1390} s={1.95} f={1} seed="dawn"
      path={[{ at: OR + 4, x: 900, dur: 52, ease: "out", gait: "walk" }]}
      e={[
        { at: -1e9, e: xp(X.smile, { look: [1, -0.2], lid: 0.4, mouth: "o" }) },
        { at: OR + 40, e: xp(X.beam, { lid: 0.35, look: [0.2, 0] }), take: true },
        { at: WALK + 22, e: xp(X.smug, { look: [0, 0], lid: 0.5 }) },
      ]}
      arms={[{ at: -1e9, a: ARMS.down }, { at: OR + 38, a: { ...ARMS.wave, frontHand: [170 + 18 * Math.sin(f * 0.45), -500] } }]}
      frontProp={f >= OR + 40 ? <Palm a={14 * Math.sin(f * 0.45)} skin="#D7A276" /> : undefined} propOver
      moves={[punchlineHold({ at: WALK + 26, len: 24 })]} />
    <Notes f={f} from={OR} to={OR + 40} x={lerp(120, 760, clamp01((f - OR) / 50))} y={420} s={1.4} />
  </g>
);
const VersionsShot: React.FC = () => {
  const f = useFilmFrame();
  const inL = ramp(f, EITHER, EITHER + 9, "out");
  const inR = ramp(f, OR, OR + 8, "out");
  const orK = pop(f, OR - 1);
  return (
    <Shot from={EITHER} to={R16}
      set={<rect x={-400} y={-400} width={2720} height={2000} fill="#2A2420" />}
      cam={[
        cut(EITHER, [500, 500, 1.55]),
        push(EITHER + 10, OR - EITHER - 14, [500, 500, 1.64]),
        push(OR, 9, [1420, 500, 1.6], "whip"),
        push(OR + 12, 34, [1420, 500, 1.68]),
        push(WALK - 8, 22, [960, 540, 1], "smooth"),
        push(WALK + 16, 40, [960, 540, 1.03]),
      ]}
    >
      <g transform={`translate(${lerp(-1000, 0, inL)} 0)`}>
        <Panel id="v1" x={30} y={110} w={915} h={760}><CLOSET f={f} /></Panel>
        <SignText x={487} y={76} size={52} color="#F3EAD3">VERSION 1: THE CLOSET</SignText>
      </g>
      <g transform={`translate(${lerp(1000, 0, inR)} 0)`}>
        <Panel id="v2" x={975} y={110} w={915} h={760}><DAWN f={f} /></Panel>
        <SignText x={1432} y={76} size={52} color="#F3EAD3">VERSION 2: HE WALKED IN</SignText>
      </g>
      <g transform={`translate(960 490) scale(${orK}) rotate(${10 * wobble(f, OR + 6, 20)})`}>
        <circle r={70} fill="#E4572E" stroke={INK} strokeWidth={6} />
        <SignText x={0} y={20} size={56} color="#F7F3E9" weight={900}>OR</SignText>
      </g>
    </Shot>
  );
};
export const Row15: React.FC = () => <><CalendarShot /><VersionsShot /></>;

void EASE; void laughShake; void slowTurn; void reachBack; void Dust; void noise;
